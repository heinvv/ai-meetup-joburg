export const MAX_COMMENT_LENGTH = 2000;
export const MAX_IMPROVE_LENGTH = 2000;
export const MAX_TOPIC_LENGTH = 300;

export const USEFUL_OPTIONS = [
  { id: 'yes', label: 'Yes' },
  { id: 'partly', label: 'Partly' },
  { id: 'no', label: 'Not really' },
] as const;

export type Useful = (typeof USEFUL_OPTIONS)[number]['id'];

export function isUseful(value: unknown): value is Useful {
  return USEFUL_OPTIONS.some(({ id }) => id === value);
}

export function usefulLabel(useful: Useful): string {
  return USEFUL_OPTIONS.find(({ id }) => id === useful)?.label ?? useful;
}

export interface CommentData {
  id: number;
  author: string;
  organiser: boolean;
  date: string;
  edited: boolean;
  deleted: boolean;
  body: string;
  own: boolean;
  canDelete: boolean;
}

export interface CommentThreadData extends CommentData {
  replies: CommentData[];
}

export interface FeedbackAnswers {
  useful: Useful;
  improve: string;
  topic: string;
}

export interface FeedbackEntry extends FeedbackAnswers {
  id: number;
  name: string;
  date: string;
}

export interface FeedbackSession {
  id: string;
  href: string;
  title: string;
  date: string;
  entries: FeedbackEntry[];
}
