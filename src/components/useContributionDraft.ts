import { useCallback, useEffect, useState } from 'react';
import type { Useful } from '../lib/discussionOptions';

export type ContributionKind = 'comment' | 'feedback';

export interface ContributionDraft {
  kind?: ContributionKind;
  comment: string;
  replyTo?: { id: number; author: string };
  rating: number | null;
  useful: Useful | null;
  improve: string;
  topic: string;
}

const emptyDraft: ContributionDraft = { comment: '', rating: null, useful: null, improve: '', topic: '' };

function readDraft(key: string): ContributionDraft | undefined {
  try {
    const stored = window.sessionStorage.getItem(key);
    return stored ? { ...emptyDraft, ...(JSON.parse(stored) as Partial<ContributionDraft>) } : undefined;
  } catch {
    return undefined;
  }
}

function storeDraft(key: string, draft: ContributionDraft) {
  try {
    if (draft.kind) window.sessionStorage.setItem(key, JSON.stringify(draft));
    else window.sessionStorage.removeItem(key);
  } catch {
    return;
  }
}

export function useContributionDraft(eventId: string) {
  const key = `contribution-draft:${eventId}`;
  const [draft, setDraft] = useState<ContributionDraft>(() => readDraft(key) ?? emptyDraft);

  useEffect(() => storeDraft(key, draft), [key, draft]);

  const updateDraft = useCallback((changes: Partial<ContributionDraft>) => setDraft((current) => ({ ...current, ...changes })), []);
  const clearDraft = useCallback(() => setDraft(emptyDraft), []);

  return { draft, updateDraft, clearDraft };
}
