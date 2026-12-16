import { useCallback, useEffect, useState } from 'react';
import type { FeedbackAnswers } from '../lib/discussionOptions';

export type ContributionKind = 'comment' | 'feedback';

export interface ContributionDraft {
  open?: ContributionKind;
  signingIn?: ContributionKind;
  comment: string;
  replyTo?: { id: number; author: string };
  feedback: FeedbackAnswers;
}

export const emptyFeedback: FeedbackAnswers = { rating: null, improve: '', topic: '' };
const emptyDraft: ContributionDraft = { comment: '', feedback: emptyFeedback };

function readDraft(key: string): ContributionDraft {
  try {
    const stored = window.sessionStorage.getItem(key);
    const draft = stored ? (JSON.parse(stored) as Partial<ContributionDraft>) : {};
    return { ...emptyDraft, ...draft, feedback: { ...emptyFeedback, ...draft.feedback } };
  } catch {
    return emptyDraft;
  }
}

function storeDraft(key: string, draft: ContributionDraft) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(draft));
  } catch {
    return;
  }
}

export function useContributionDraft(eventId: string) {
  const key = `session-draft:${eventId}`;
  const [draft, setDraft] = useState<ContributionDraft>(() => readDraft(key));

  useEffect(() => storeDraft(key, draft), [key, draft]);

  const updateDraft = useCallback((changes: Partial<ContributionDraft>) => setDraft((current) => ({ ...current, ...changes })), []);
  const updateFeedback = useCallback(
    (changes: Partial<FeedbackAnswers>) => setDraft((current) => ({ ...current, feedback: { ...current.feedback, ...changes } })),
    [],
  );

  return { draft, updateDraft, updateFeedback };
}
