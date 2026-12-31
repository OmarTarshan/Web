import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { PDFDocumentProxy, RenderTask } from 'pdfjs-dist/types/src/display/api';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut
} from 'lucide-react';

type PdfJsModule = typeof import('pdfjs-dist');
let pdfjsPromise: Promise<PdfJsModule> | null = null;
let sharedWorker: Worker | null = null;

async function loadPdfJs(): Promise<PdfJsModule> {
  if (!pdfjsPromise) {
    pdfjsPromise = import('pdfjs-dist');
  }
  const pdfjsLib = await pdfjsPromise;
  if (typeof window !== 'undefined' && !sharedWorker) {
    try {
      sharedWorker = new Worker(
        new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url),
        { type: 'module' }
      );
      pdfjsLib.GlobalWorkerOptions.workerPort = sharedWorker;
    } catch {
      // Fallback on restricted WebViews
    }
  }
  return pdfjsLib;
}

interface PdfPageSlotProps {
  pdfDoc: PDFDocumentProxy;
  pageNumber: number;
  scaleMode: number | 'fit';
  containerWidth: number;
  defaultAspect: number;
  scrollRoot: HTMLDivElement | null;
  registerEl: (pageNumber: number, el: HTMLDivElement | null) => void;
}

const PdfPageSlot: React.FC<PdfPageSlotProps> = React.memo(
  ({ pdfDoc, pageNumber, scaleMode, containerWidth, defaultAspect, scrollRoot, registerEl }) => {
    const slotRef = useRef<HTMLDivElement | null>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const renderTaskRef = useRef<RenderTask | null>(null);

    const [shouldRender, setShouldRender] = useState(pageNumber <= 2);
    const [renderedKey, setRenderedKey] = useState('');
    const [dims, setDims] = useState<{ w: number; h: number }>(() => {
      const w = Math.max(250, containerWidth - 28);
      return { w, h: Math.round(w * defaultAspect) };
    });

    useEffect(() => {
      const el = slotRef.current;
      if (!el || shouldRender) return;
      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShouldRender(true);
            observer.disconnect();
          }
        },
        { root: scrollRoot, rootMargin: '400px 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, [scrollRoot, shouldRender]);

    useEffect(() => {
      if (!shouldRender || !canvasRef.current) return;
      const targetKey = `${pageNumber}-${scaleMode}-${containerWidth}`;
      if (renderedKey === targetKey) return;

      let cancelled = false;

      const render = async () => {
        try {
          if (renderTaskRef.current) {
            try { renderTaskRef.current.cancel(); } catch {}
            renderTaskRef.current = null;
          }
          const page = await pdfDoc.getPage(pageNumber);
          if (cancelled || !canvasRef.current) return;

          const baseViewport = page.getViewport({ scale: 1 });
          const availW = Math.min(860, Math.max(250, containerWidth - 28));
          const effectiveScale =
            scaleMode === 'fit' ? Math.min(1.65, availW / baseViewport.width) : scaleMode;

          const viewport = page.getViewport({ scale: effectiveScale });
          const outputScale = Math.min(window.devicePixelRatio || 1, 2);

          const cssW = Math.floor(viewport.width);
          const cssH = Math.floor(viewport.height);
          setDims({ w: cssW, h: cssH });

          const canvas = canvasRef.current;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          canvas.width = Math.floor(viewport.width * outputScale);
          canvas.height = Math.floor(viewport.height * outputScale);
          canvas.style.width = `${cssW}px`;
          canvas.style.height = `${cssH}px`;

          ctx.direction = 'ltr';
          const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : undefined;
          const task = page.render({ canvas, canvasContext: ctx, viewport, transform });
          renderTaskRef.current = task;
          await task.promise;
          if (!cancelled) setRenderedKey(targetKey);
        } catch (err: unknown) {
          if ((err as { name?: string })?.name !== 'RenderingCancelledException') {
            // ignore
          }
        }
      };

      render();
      return () => {
        cancelled = true;
        if (renderTaskRef.current) {
          try { renderTaskRef.current.cancel(); } catch {}
        }
      };
    }, [shouldRender, pdfDoc, pageNumber, scaleMode, containerWidth, renderedKey]);

    const setRefs = useCallback(
      (el: HTMLDivElement | null) => {
        slotRef.current = el;
        registerEl(pageNumber, el);
      },
      [pageNumber, registerEl]
    );

    return (
      <div
        ref={setRefs}
        data-pdf-page={pageNumber}
        className="web-pdf-page-slot"
        style={{ minWidth: dims.w, minHeight: dims.h }}
      >
        <canvas ref={canvasRef} dir="ltr" />
        <span className="web-pdf-page-num" dir="ltr">
          {pageNumber}
        </span>
      </div>
    );
  }
);

interface PdfCanvasViewerProps {
  url: string;
  downloadName: string;
  title: string;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  url,
  downloadName,
  title
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const pageElsRef = useRef<Map<number, HTMLDivElement>>(new Map());

  const [isExpanded, setIsExpanded] = useState(false);
  const [pdfDoc, setPdfDoc] = useState<PDFDocumentProxy | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [numPages, setNumPages] = useState(0);
  const [defaultAspect, setDefaultAspect] = useState(0.75);
  const [scale, setScale] = useState<number | 'fit'>('fit');
  const [containerWidth, setContainerWidth] = useState(700);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const registerPageEl = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) pageElsRef.current.set(pageNum, el);
    else pageElsRef.current.delete(pageNum);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 100) setContainerWidth(el.clientWidth);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isExpanded]);

  useEffect(() => {
    let cancelled = false;
    let activeTask: { promise: Promise<PDFDocumentProxy>; destroy: () => Promise<void> } | null = null;
    const controller = new AbortController();

    setLoadingDoc(true);
    setErrorMsg(null);
    setPdfDoc(null);
    setCurrentPage(1);
    setNumPages(0);
    pageElsRef.current.clear();

    const loadPdf = async () => {
      try {
        const pdfjsLib = await loadPdfJs();
        if (cancelled) return;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (cancelled) return;

        activeTask = pdfjsLib.getDocument({ data: bytes, useSystemFonts: true });
        const doc = await activeTask.promise;
        if (cancelled) {
          doc.cleanup();
          return;
        }
        try {
          const p1 = await doc.getPage(1);
          const vp = p1.getViewport({ scale: 1 });
          if (!cancelled && vp.width > 0) setDefaultAspect(vp.height / vp.width);
        } catch {}

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setLoadingDoc(false);
      } catch (err: unknown) {
        if (cancelled || (err as { name?: string })?.name === 'AbortError') return;
        setErrorMsg('تعذّر عرض الملف مباشرة داخل الصفحة. استخدم زر «فتح في تبويب جديد» أو «تحميل PDF».');
        setLoadingDoc(false);
      }
    };

    loadPdf();
    return () => {
      cancelled = true;
      controller.abort();
      if (activeTask) activeTask.destroy();
    };
  }, [url]);

  useEffect(() => {
    return () => {
      if (pdfDoc) pdfDoc.cleanup();
    };
  }, [pdfDoc]);

  const handleScroll = useCallback(() => {
    const container = scrollRef.current;
    if (!container || numPages === 0) return;
    const midY = container.scrollTop + container.clientHeight * 0.35;
    let bestPage = 1;
    let bestDist = Infinity;
    pageElsRef.current.forEach((el, pNum) => {
      const dist = Math.abs(el.offsetTop + el.offsetHeight * 0.4 - midY);
      if (dist < bestDist) {
        bestDist = dist;
        bestPage = pNum;
      }
    });
    setCurrentPage(bestPage);
  }, [numPages]);

  const jumpToPage = (target: number) => {
    const clamped = Math.max(1, Math.min(numPages, target));
    setCurrentPage(clamped);
    pageElsRef.current.get(clamped)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const applyZoomWithScrollAnchor = (updater: (prev: 'fit' | number) => 'fit' | number) => {
    const el = scrollRef.current;
    const ratio = el && el.scrollHeight > 0 ? (el.scrollTop + el.clientHeight * 0.25) / el.scrollHeight : 0;
    setScale(updater);
    if (el && ratio > 0) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (scrollRef.current) {
            scrollRef.current.scrollTop = Math.max(0, ratio * scrollRef.current.scrollHeight - scrollRef.current.clientHeight * 0.25);
          }
        });
      });
    }
  };

  const zoomOut = () => applyZoomWithScrollAnchor((s) => Math.max(0.6, +(typeof s === 'number' ? s - 0.15 : 0.85).toFixed(2)));
  const zoomIn = () => applyZoomWithScrollAnchor((s) => Math.min(2.2, +(typeof s === 'number' ? s + 0.15 : 1.15).toFixed(2)));
  const zoomLabel = scale === 'fit' ? '100%' : `${Math.round(scale * 100)}%`;

  return (
    <div className={`web-pdf-viewer ${isExpanded ? 'is-fullscreen' : ''}`}>
      <div className="web-pdf-toolbar">
        <div className="web-pdf-title-wrap">
          <FileText size={16} />
          <strong>{title}</strong>
        </div>

        <div className="web-pdf-controls">
          <div className="web-pdf-pill-group">
            <button
              type="button"
              className="web-pdf-pill-btn"
              disabled={loadingDoc || currentPage <= 1}
              onClick={() => jumpToPage(currentPage - 1)}
              title="الصفحة السابقة"
            >
              <ChevronRight size={15} />
            </button>
            <span className="web-pdf-pill-label" dir="ltr">
              {numPages > 0 ? `${currentPage} / ${numPages}` : '— / —'}
            </span>
            <button
              type="button"
              className="web-pdf-pill-btn"
              disabled={loadingDoc || currentPage >= numPages}
              onClick={() => jumpToPage(currentPage + 1)}
              title="الصفحة التالية"
            >
              <ChevronLeft size={15} />
            </button>
          </div>

          <div className="web-pdf-pill-group">
            <button type="button" className="web-pdf-pill-btn" onClick={zoomOut} title="تصغير">
              <ZoomOut size={14} />
            </button>
            <button type="button" className="web-pdf-pill-btn web-pdf-zoom-fit" onClick={() => setScale('fit')} title="ملاءمة العرض">
              {zoomLabel}
            </button>
            <button type="button" className="web-pdf-pill-btn" onClick={zoomIn} title="تكبير">
              <ZoomIn size={14} />
            </button>
          </div>

          <button
            type="button"
            className="web-pdf-action-btn"
            onClick={() => setIsExpanded((e) => !e)}
            title={isExpanded ? 'تصغير العارض' : 'توسيع العارض'}
          >
            {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
          </button>
        </div>

        <div className="web-pdf-links">
          <a href={url} target="_blank" rel="noopener noreferrer" className="web-pdf-action-btn">
            <ExternalLink size={14} />
            <span>تبويب جديد</span>
          </a>
          <a href={url} download={downloadName} className="web-pdf-action-btn primary">
            <Download size={14} />
            <span>تحميل</span>
          </a>
        </div>
      </div>

      <div ref={scrollRef} dir="ltr" className="web-pdf-stage" onScroll={handleScroll}>
        {loadingDoc && (
          <div className="web-pdf-status">
            <Loader2 size={24} className="spin-icon" />
            <span>جاري تحميل صفحات الملف...</span>
          </div>
        )}
        {errorMsg && !loadingDoc && <p className="web-pdf-error">{errorMsg}</p>}
        {!loadingDoc &&
          !errorMsg &&
          pdfDoc &&
          Array.from({ length: numPages }, (_, i) => i + 1).map((pNum) => (
            <PdfPageSlot
              key={`${url}-p${pNum}`}
              pdfDoc={pdfDoc}
              pageNumber={pNum}
              scaleMode={scale}
              containerWidth={containerWidth}
              defaultAspect={defaultAspect}
              scrollRoot={scrollRef.current}
              registerEl={registerPageEl}
            />
          ))}
      </div>
    </div>
  );
};
