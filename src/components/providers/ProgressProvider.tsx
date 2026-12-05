"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type StudyTrack = "6m" | "12m" | "18m";

export interface LastVisitedDoc {
  slugKey: string;
  href: string;
  title: string;
  visitedAt: string;
}

export interface ProgressState {
  completedDocs: Record<string, boolean>;
  checkedItems: Record<string, boolean>;
  lastVisited: LastVisitedDoc | null;
  selectedTrack: StudyTrack;
}

interface ImportResult {
  ok: boolean;
  error?: string;
}

interface ProgressContextValue {
  state: ProgressState;
  hydrated: boolean;
  isDocCompleted: (slugKey: string) => boolean;
  toggleDocCompleted: (slugKey: string) => void;
  setDocCompleted: (slugKey: string, completed: boolean) => void;
  isItemChecked: (slugKey: string, index: number) => boolean;
  toggleCheckedItem: (slugKey: string, index: number) => void;
  getCheckedCountForDoc: (slugKey: string, totalCheckboxes: number) => number;
  recordVisit: (doc: { slugKey: string; href: string; title: string }) => void;
  setSelectedTrack: (track: StudyTrack) => void;
  exportProgress: () => void;
  importProgress: (jsonText: string) => ImportResult;
  resetProgress: () => void;
}

const STORAGE_KEY = "studyai_progress_v1";

const DEFAULT_STATE: ProgressState = {
  completedDocs: {},
  checkedItems: {},
  lastVisited: null,
  selectedTrack: "12m",
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function sanitizeBooleanRecord(raw: unknown): Record<string, boolean> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof k === "string" && v === true) {
      result[k] = true;
    }
  }
  return result;
}

function parseProgressPayload(raw: unknown): ProgressState | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;

  const completedDocs = sanitizeBooleanRecord(obj.completedDocs);
  const checkedItems = sanitizeBooleanRecord(obj.checkedItems);

  let selectedTrack: StudyTrack = "12m";
  if (
    obj.selectedTrack === "6m" ||
    obj.selectedTrack === "12m" ||
    obj.selectedTrack === "18m"
  ) {
    selectedTrack = obj.selectedTrack;
  }

  let lastVisited: LastVisitedDoc | null = null;
  if (
    obj.lastVisited &&
    typeof obj.lastVisited === "object" &&
    !Array.isArray(obj.lastVisited)
  ) {
    const lv = obj.lastVisited as Record<string, unknown>;
    if (
      typeof lv.slugKey === "string" &&
      typeof lv.href === "string" &&
      typeof lv.title === "string"
    ) {
      lastVisited = {
        slugKey: lv.slugKey,
        href: lv.href,
        title: lv.title,
        visitedAt:
          typeof lv.visitedAt === "string"
            ? lv.visitedAt
            : new Date().toISOString(),
      };
    }
  }

  return {
    completedDocs,
    checkedItems,
    lastVisited,
    selectedTrack,
  };
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = parseProgressPayload(JSON.parse(raw));
        if (parsed) {
          setState(parsed);
        }
      }
    } catch {
      // Ignore corrupted localStorage payloads
    } finally {
      setHydrated(true);
    }

    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        const parsed = parseProgressPayload(JSON.parse(event.newValue));
        if (parsed) setState(parsed);
      } catch {
        // Ignore invalid cross-tab payload
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: ProgressState) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: ProgressState) => ProgressState) => {
      setState((prev) => {
        const next = updater(prev);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const isDocCompleted = useCallback(
    (slugKey: string) => Boolean(state.completedDocs[slugKey]),
    [state.completedDocs]
  );

  const setDocCompleted = useCallback(
    (slugKey: string, completed: boolean) => {
      updateState((prev) => {
        const nextCompleted = { ...prev.completedDocs };
        if (completed) {
          nextCompleted[slugKey] = true;
        } else {
          delete nextCompleted[slugKey];
        }
        return { ...prev, completedDocs: nextCompleted };
      });
    },
    [updateState]
  );

  const toggleDocCompleted = useCallback(
    (slugKey: string) => {
      updateState((prev) => {
        const nextCompleted = { ...prev.completedDocs };
        if (nextCompleted[slugKey]) {
          delete nextCompleted[slugKey];
        } else {
          nextCompleted[slugKey] = true;
        }
        return { ...prev, completedDocs: nextCompleted };
      });
    },
    [updateState]
  );

  const isItemChecked = useCallback(
    (slugKey: string, index: number) =>
      Boolean(state.checkedItems[`${slugKey}::${index}`]),
    [state.checkedItems]
  );

  const toggleCheckedItem = useCallback(
    (slugKey: string, index: number) => {
      const key = `${slugKey}::${index}`;
      updateState((prev) => {
        const nextItems = { ...prev.checkedItems };
        if (nextItems[key]) {
          delete nextItems[key];
        } else {
          nextItems[key] = true;
        }
        return { ...prev, checkedItems: nextItems };
      });
    },
    [updateState]
  );

  const getCheckedCountForDoc = useCallback(
    (slugKey: string, totalCheckboxes: number) => {
      let count = 0;
      for (let i = 0; i < totalCheckboxes; i++) {
        if (state.checkedItems[`${slugKey}::${i}`]) {
          count += 1;
        }
      }
      return count;
    },
    [state.checkedItems]
  );

  const recordVisit = useCallback(
    (doc: { slugKey: string; href: string; title: string }) => {
      updateState((prev) => {
        if (
          prev.lastVisited &&
          prev.lastVisited.slugKey === doc.slugKey &&
          prev.lastVisited.href === doc.href &&
          prev.lastVisited.title === doc.title
        ) {
          // Update timestamp only if older than 60s to avoid excessive writes
          const elapsed =
            Date.now() - new Date(prev.lastVisited.visitedAt).getTime();
          if (!Number.isNaN(elapsed) && elapsed < 60_000) {
            return prev;
          }
        }
        return {
          ...prev,
          lastVisited: {
            slugKey: doc.slugKey,
            href: doc.href,
            title: doc.title,
            visitedAt: new Date().toISOString(),
          },
        };
      });
    },
    [updateState]
  );

  const setSelectedTrack = useCallback(
    (track: StudyTrack) => {
      updateState((prev) => ({ ...prev, selectedTrack: track }));
    },
    [updateState]
  );

  const exportProgress = useCallback(() => {
    const payload = {
      schema: "studyai_progress_v1",
      exportedAt: new Date().toISOString(),
      ...state,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `studyai-progress-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [state]);

  const importProgress = useCallback(
    (jsonText: string): ImportResult => {
      try {
        const parsedJson = JSON.parse(jsonText);
        const validated = parseProgressPayload(parsedJson);
        if (!validated) {
          return {
            ok: false,
            error: "Định dạng tệp JSON không hợp lệ hoặc bị thiếu trường dữ liệu.",
          };
        }
        setState(validated);
        persist(validated);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "Không thể phân tích cú pháp JSON. Vui lòng kiểm tra lại tệp.",
        };
      }
    },
    [persist]
  );

  const resetProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    persist(DEFAULT_STATE);
  }, [persist]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      state,
      hydrated,
      isDocCompleted,
      toggleDocCompleted,
      setDocCompleted,
      isItemChecked,
      toggleCheckedItem,
      getCheckedCountForDoc,
      recordVisit,
      setSelectedTrack,
      exportProgress,
      importProgress,
      resetProgress,
    }),
    [
      state,
      hydrated,
      isDocCompleted,
      toggleDocCompleted,
      setDocCompleted,
      isItemChecked,
      toggleCheckedItem,
      getCheckedCountForDoc,
      recordVisit,
      setSelectedTrack,
      exportProgress,
      importProgress,
      resetProgress,
    ]
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress phải được gọi bên trong ProgressProvider");
  }
  return ctx;
}
