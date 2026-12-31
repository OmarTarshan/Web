export type TabId =
  | 'all'
  | 'html'
  | 'css'
  | 'integration'
  | 'aspnet'
  | 'compiler'
  | 'flashcards'
  | 'exams';

export type PillarId = 'html' | 'css' | 'integration' | 'aspnet';

export interface CodeBlockData {
  lang: string;
  title: string;
  code: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface MaterialFileData {
  name: string;
  label: string;
  url: string;
}

export interface LiveDemoData {
  fromCode?: boolean;
  html?: string;
  css?: string;
  height?: number;
}

export interface LessonCard {
  id: string;
  pillar: PillarId;
  badge: string;
  title: string;
  subtitle: string;
  summary: string;
  keyPoints: string[];
  codeExample?: CodeBlockData;
  extraCode?: CodeBlockData;
  liveDemo?: LiveDemoData;
  table?: TableData;
  note?: string;
  examTip?: string;
  videoNumber?: number;
  videoId?: string;
  videoTitle?: string;
  videoUrl?: string;
  materialFile?: MaterialFileData;
  hasLocalSummary?: boolean;
}

export interface ValidationCheck {
  label: string;
  passed: boolean;
  feedback?: string;
}

export interface ValidationResult {
  passed: boolean;
  checks: ValidationCheck[];
  summary: string;
}

export interface CompilerChallenge {
  id: string;
  title: string;
  pillar: 'html' | 'css' | 'integration';
  difficulty: 'مبتدئ' | 'متوسط' | 'امتحاني';
  prompt: string;
  requirements: string[];
  hint: string;
  htmlPlaceholder: string;
  cssPlaceholder: string;
  singlePlaceholder?: string;
  htmlSolution: string;
  cssSolution: string;
  validate: (doc: Document, win: Window) => ValidationResult;
}

export interface FlashcardItem {
  id: string;
  category: PillarId;
  front: string;
  back: string;
  code?: string;
}

export interface QuizQuestion {
  id: string;
  category: PillarId;
  question: string;
  code?: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface ExamDefinition {
  id: string;
  title: string;
  description: string;
  category: PillarId | 'all';
  questionCount: number;
  defaultMinutes: number;
  accent: string;
}

export interface BookmarkEntry {
  id: string;
  type: 'lesson' | 'flashcard' | 'question';
  title: string;
  subtitle: string;
  tab: TabId;
}
