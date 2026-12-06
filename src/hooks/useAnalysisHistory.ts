import { useCallback, useEffect, useState } from "react";
import type { HistoryEntry, ScamAnalysisResult } from "../types/scam";

const STORAGE_KEY = "ai_scam_shield_history_v1";
const PREF_KEY = "ai_scam_shield_save_history_v1";
const MAX_HISTORY_ITEMS = 40;

function readInitialHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function readSavePreference(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const val = window.localStorage.getItem(PREF_KEY);
    return val === null ? true : val === "true";
  } catch {
    return true;
  }
}

export function useAnalysisHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(readInitialHistory);
  const [saveEnabled, setSaveEnabled] = useState<boolean>(readSavePreference);

  useEffect(() => {
    try {
      window.localStorage.setItem(PREF_KEY, String(saveEnabled));
    } catch {
      // Ignore storage quota errors
    }
  }, [saveEnabled]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors
    }
  }, [history]);

  const addEntry = useCallback(
    (result: ScamAnalysisResult, rawPreview: string, isDemo?: boolean) => {
      if (!saveEnabled) return;
      // Redact long raw sensitive content: store only a brief non-sensitive preview label
      const sanitizedPreview = rawPreview.replace(/\s+/g, " ").trim().slice(0, 96);
      const entry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        mode: result.mode,
        previewLabel: sanitizedPreview || `${result.mode.toUpperCase()} inspection`,
        result,
        createdAt: result.analyzedAt,
        isDemo,
      };
      setHistory((prev) => [entry, ...prev].slice(0, MAX_HISTORY_ITEMS));
    },
    [saveEnabled]
  );

  const deleteEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const toggleSaveEnabled = useCallback((next: boolean) => {
    setSaveEnabled(next);
  }, []);

  return {
    history,
    saveEnabled,
    addEntry,
    deleteEntry,
    clearHistory,
    toggleSaveEnabled,
  };
}
