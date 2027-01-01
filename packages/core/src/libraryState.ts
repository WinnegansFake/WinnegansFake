/**
 * libraryState.ts
 * Unified cross-work bookmarks + reading progress (v5.0.0).
 *
 * One localStorage record (`wf_library_state_v2`) holds bookmarks for
 * every work plus per-work read-page progress, replacing the v4 split
 * storage (bookmark cookie + `wf_bookmarks_backup` array + one
 * `wf_read_pages_<workId>` key per work). Migration is backward
 * compatible: legacy bookmarks (including pre-workId items, which are
 * Finnegans Wake) and legacy per-work progress keys are folded in on
 * first load, and writers keep the legacy keys updated so a downgrade
 * still sees bookmarks and progress.
 */
export const LIBRARY_STATE_KEY = 'wf_library_state_v2';
export const LEGACY_BOOKMARKS_KEY = 'wf_bookmarks_backup';
export const LEGACY_PROGRESS_PREFIX = 'wf_read_pages_';

export interface LibraryBookmark {
  id: string;
  workId?: string;
  page: number;
  line?: number;
  annotationId?: string;
  title?: string;
  excerpt?: string;
  note?: string;
  createdAt?: string;
}

export interface WorkProgress {
  readPages: number[];
  lastPage?: number;
  updatedAt?: string;
}

export interface LibraryState {
  version: 2;
  bookmarks: LibraryBookmark[];
  progress: Record<string, WorkProgress>;
  updatedAt?: string;
}

export function emptyLibraryState(): LibraryState {
  return { version: 2, bookmarks: [], progress: {} };
}

function cleanPages(pages: unknown): number[] {
  if (!Array.isArray(pages)) return [];
  return [...new Set(pages.filter((p): p is number => typeof p === 'number' && Number.isFinite(p) && p >= 0))].sort((a, b) => a - b);
}

function bookmarkKey(b: LibraryBookmark): string {
  return `${b.workId || 'finnegans-wake'}:${b.page}:${b.line ?? ''}`;
}

/** Normalise any stored bookmark list: legacy items gain the Wake workId. */
export function normalizeBookmarks(items: unknown): LibraryBookmark[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const out: LibraryBookmark[] = [];
  for (const raw of items) {
    if (!raw || typeof raw !== 'object') continue;
    const b = raw as LibraryBookmark;
    if (typeof b.page !== 'number') continue;
    const item: LibraryBookmark = { ...b, id: b.id || `bm-${bookmarkKey(b)}`, workId: b.workId || 'finnegans-wake' };
    const key = bookmarkKey(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

export interface LegacyLibraryData {
  /** Parsed wf_library_state_v2, if present. */
  unified?: unknown;
  /** Bookmarks from the v4 cookie and/or wf_bookmarks_backup. */
  legacyBookmarks?: unknown;
  /** Map of workId -> parsed wf_read_pages_<workId> arrays. */
  legacyProgress?: Record<string, unknown>;
}

/**
 * Merge unified v2 state with any legacy v4 storage. Unified entries
 * win on conflict; legacy-only bookmarks/progress are preserved, so
 * upgrading never loses a bookmark or a read page.
 */
export function migrateLibraryState(legacy: LegacyLibraryData): LibraryState {
  const state = emptyLibraryState();
  const unified = legacy.unified as Partial<LibraryState> | undefined;
  if (unified && typeof unified === 'object') {
    state.bookmarks = normalizeBookmarks(unified.bookmarks);
    if (unified.progress && typeof unified.progress === 'object') {
      for (const [workId, prog] of Object.entries(unified.progress)) {
        const p = prog as WorkProgress;
        state.progress[workId] = { readPages: cleanPages(p?.readPages), lastPage: p?.lastPage, updatedAt: p?.updatedAt };
      }
    }
    state.updatedAt = unified.updatedAt;
  }
  const known = new Set(state.bookmarks.map(bookmarkKey));
  for (const b of normalizeBookmarks(legacy.legacyBookmarks)) {
    if (!known.has(bookmarkKey(b))) {
      state.bookmarks.push(b);
      known.add(bookmarkKey(b));
    }
  }
  if (legacy.legacyProgress) {
    for (const [workId, pages] of Object.entries(legacy.legacyProgress)) {
      const merged = cleanPages([...(state.progress[workId]?.readPages ?? []), ...cleanPages(pages)]);
      state.progress[workId] = { ...state.progress[workId], readPages: merged };
    }
  }
  return state;
}

/** Read every legacy progress key from a Storage-like object. */
export function collectLegacyProgress(storage: Pick<Storage, 'length' | 'key' | 'getItem'>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (!key || !key.startsWith(LEGACY_PROGRESS_PREFIX)) continue;
    try {
      out[key.slice(LEGACY_PROGRESS_PREFIX.length)] = JSON.parse(storage.getItem(key) || '[]');
    } catch {
      // ignore malformed legacy progress
    }
  }
  return out;
}

/** Load + migrate the unified state from localStorage (client only). */
export function loadLibraryState(storage: Storage): LibraryState {
  let unified: unknown;
  let legacyBookmarks: unknown;
  try { unified = JSON.parse(storage.getItem(LIBRARY_STATE_KEY) || 'null') ?? undefined; } catch { unified = undefined; }
  try { legacyBookmarks = JSON.parse(storage.getItem(LEGACY_BOOKMARKS_KEY) || 'null') ?? undefined; } catch { legacyBookmarks = undefined; }
  return migrateLibraryState({ unified, legacyBookmarks, legacyProgress: collectLegacyProgress(storage) });
}

/**
 * Persist the unified state, and mirror bookmarks/progress back into
 * the legacy keys for downgrade compatibility.
 */
export function saveLibraryState(storage: Storage, state: LibraryState): void {
  const stamped: LibraryState = { ...state, version: 2, updatedAt: new Date().toISOString() };
  storage.setItem(LIBRARY_STATE_KEY, JSON.stringify(stamped));
  try { storage.setItem(LEGACY_BOOKMARKS_KEY, JSON.stringify(stamped.bookmarks)); } catch { /* quota */ }
  for (const [workId, prog] of Object.entries(stamped.progress)) {
    try { storage.setItem(`${LEGACY_PROGRESS_PREFIX}${workId}`, JSON.stringify(prog.readPages)); } catch { /* quota */ }
  }
}

export function withBookmarks(state: LibraryState, bookmarks: LibraryBookmark[]): LibraryState {
  return { ...state, bookmarks: normalizeBookmarks(bookmarks) };
}

export function withProgress(state: LibraryState, workId: string, readPages: number[], lastPage?: number): LibraryState {
  return {
    ...state,
    progress: {
      ...state.progress,
      [workId]: { readPages: cleanPages(readPages), lastPage: lastPage ?? state.progress[workId]?.lastPage, updatedAt: new Date().toISOString() },
    },
  };
}
