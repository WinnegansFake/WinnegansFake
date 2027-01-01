'use client';

import React, { useState, useEffect, useRef, useMemo, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnnotationItem, PageAnnotationsData, PageLine } from '@/types/annotations';
import { InlineEditor } from './InlineEditor';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  PlusCircle,
  BookOpen,
  FileCode2,
  Bookmark,
  ExternalLink,
  Tag,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  Users,
  Info,
  Archive,
  Compass,
  Terminal,
  Zap,
  RotateCw,
  CornerDownRight,
  UploadCloud,
  FileUp,
  Download,
  Copy,
  Check,
  Search,
  Filter,
  Layers,
  Sparkles,
  AlertCircle,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  Type,
  X,
  ArrowUpDown,
  SlidersHorizontal,
  RotateCcw,
  FolderTree,
  GraduationCap,
  BookmarkCheck,
  Link2,
  FolderOpen,
  Settings,
  GitPullRequest,
} from 'lucide-react';
import {
  getBasePath,
  getBookAndChapterInfo,
  ANALYTICAL_REGISTERS,
  ARCHIVE_EPUB_URL,
  ULYSSES_EPUB_URL,
  NEUROMANCER_EPUB_URL,
  GITHUB_REPO_URL,
  getWork,
  getAllWorks,
  getSeriesNeighbors,
  loadLibraryState,
  saveLibraryState,
  withProgress,
  type WorkDefinition,
} from '@/lib/constants';
import {
  LayerGroupMode,
  AnnotationSortMode,
  AnnotationLayerGroup,
  extractPrimaryAuthor,
  getPrimaryRegisterId,
  getUniqueAuthors,
  getUniqueTags,
  groupAndSortAnnotations,
} from '@/lib/annotationLayers';
import { browserEpub, ParsedEpubPage } from '@/lib/epubReader';
import { AnnotationHoverPopup, HoverPopupData } from './AnnotationHoverPopup';
import { segmentAnnotatedLine } from '@/lib/lineAnnotator';
import { useBookmarks } from './BookmarkContext';
import { useSearch } from './SearchContext';
import { BookmarksModal } from './BookmarksModal';
import {
  readEpubCookie,
  writeEpubCookie,
  deleteEpubCookie,
  EpubCookiePayload,
  CookieDuration,
  getDurationLabel,
} from '@winnegans/theme';
import { EpubSourceModal } from './EpubSourceModal';
import { GithubPrModal } from './GithubPrModal';
import { CitationModal } from './CitationModal';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';
import { AcousticPlayer } from './AcousticPlayer';
import { DualPaneComparison } from './DualPaneComparison';
import { Keyboard, Columns } from 'lucide-react';

export interface UniversalReaderProps {
  initialWorkId?: string;
  initialPage?: number;
}

export function UniversalReader({
  initialWorkId = 'finnegans-wake',
  initialPage,
}: UniversalReaderProps = {}) {
  const [currentWorkId, setCurrentWorkId] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('work') || initialWorkId;
    }
    return initialWorkId;
  });

  const defaultPage = initialPage || (initialWorkId === 'finnegans-wake' ? 3 : getWork(initialWorkId).startPage);
  const [currentPage, setCurrentPage] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const workParam = params.get('work') || initialWorkId;
      const targetWork = getWork(workParam);
      const maxP = targetWork.totalPages || 628;
      const p = parseInt(params.get('page') || '', 10);
      if (!isNaN(p) && p >= targetWork.startPage && p <= maxP) {
        return p;
      }
      return initialPage || (workParam === 'finnegans-wake' ? 3 : targetWork.startPage);
    }
    return defaultPage;
  });

  const [pageInput, setPageInput] = useState<string>(String(defaultPage));
  const [lines, setLines] = useState<PageLine[]>([]);
  const [annotationsData, setAnnotationsData] = useState<PageAnnotationsData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [epubLoaded, setEpubLoaded] = useState<boolean>(false);
  const [epubFileName, setEpubFileName] = useState<string>('');
  const [viewMode, setViewMode] = useState<'line-indexed' | 'raw-epub'>('line-indexed');
  const [epubModalOpen, setEpubModalOpen] = useState<boolean>(false);
  const [savedEpubCookie, setSavedEpubCookie] = useState<EpubCookiePayload | null>(null);
  const [epubLocation, setEpubLocation] = useState<string>('');

  // Fullscreen & Reading View states
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [fullscreenFontSize, setFullscreenFontSize] = useState<number>(18);
  const [fullscreenShowNotes, setFullscreenShowNotes] = useState<boolean>(false);
  const [fullscreenShowFilters, setFullscreenShowFilters] = useState<boolean>(false);
  const [hoverPopup, setHoverPopup] = useState<HoverPopupData | null>(null);
  const popupTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Reading Progress Tracker (localStorage)
  const [readPages, setReadPages] = useState<number[]>([]);
  const [isDualPane, setIsDualPane] = useState<boolean>(false);

  // Load read progress from localStorage after mount and whenever the work
  // changes (render adjustment; localStorage is client-only).
  const isMounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [readPagesWorkId, setReadPagesWorkId] = useState<string | null>(null);
  if (isMounted && readPagesWorkId !== currentWorkId) {
    setReadPagesWorkId(currentWorkId);
    try {
      // Unified cross-work progress; legacy wf_read_pages_<work>
      // keys are migrated in by loadLibraryState.
      setReadPages(loadLibraryState(localStorage).progress[currentWorkId]?.readPages ?? []);
    } catch {
      setReadPages([]);
    }
  }

  const toggleCurrentPageRead = () => {
    setReadPages((prev) => {
      const exists = prev.includes(currentPage);
      const updated = exists
        ? prev.filter((p) => p !== currentPage)
        : [...prev, currentPage].sort((a, b) => a - b);
      try {
        saveLibraryState(localStorage, withProgress(loadLibraryState(localStorage), currentWorkId, updated, currentPage));
      } catch (e) {
        console.error('Failed to save read progress:', e);
      }
      return updated;
    });
  };

  // Scholarly Tools & Acoustic / Shortcut Overlays
  const [showCitationModal, setShowCitationModal] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);
  const [activeSpokenLine, setActiveSpokenLine] = useState<number | null>(null);

  const isCurrentPageRead = readPages.includes(currentPage);

  // Bookmarks hook (cookie-backed)
  const {
    bookmarks,
    toggleBookmark,
    isPageBookmarked,
    isLineBookmarked,
    setShowBookmarksModal,
  } = useBookmarks();

  const {
    openSearch,
    setActiveWorkId,
    registerNavigateHandler,
    registerEpubModalHandler,
  } = useSearch();

  // Filters, layers & sorting
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedRegister, setSelectedRegister] = useState<string>('all');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [layerGroupBy, setLayerGroupBy] = useState<LayerGroupMode>('none');
  const [sortBy, setSortBy] = useState<AnnotationSortMode>('line-asc');
  const [collapsedLayers, setCollapsedLayers] = useState<Record<string, boolean>>({});

  // Active editor states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreatingForLine, setIsCreatingForLine] = useState<number | null>(null);
  const [isCreatingInPanel, setIsCreatingInPanel] = useState<boolean>(false);
  // Generated in the open-creator event handlers (not during render) so the
  // draft annotation id stays stable across re-renders of the editor.
  const [draftAnnotationId, setDraftAnnotationId] = useState<string>('');
  const beginCreatingAnnotation = (line: number | null) => {
    setDraftAnnotationId(
      `${String(currentPage).padStart(3, '0')}.${String(line || 1).padStart(2, '0')}-${Math.random().toString(16).substring(2, 6)}`
    );
    if (line !== null) {
      setIsCreatingForLine(line);
    } else {
      setIsCreatingInPanel(true);
    }
  };
  const [selectedAnnotationId, setSelectedAnnotationId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);
  const [copiedSnippet, setCopiedSnippet] = useState(false);
  const [prModalAnnotation, setPrModalAnnotation] = useState<AnnotationItem | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const loadRequestIdRef = useRef<number>(0);

  // Synchronize search context with current active work
  useEffect(() => {
    if (setActiveWorkId) {
      setActiveWorkId(currentWorkId);
    }
  }, [currentWorkId, setActiveWorkId]);

  // Load annotations from static JSON file with STRICT work boundary enforcement
  const loadPageData = async (page: number, workIdToUse?: string) => {
    const activeWorkId = workIdToUse || currentWorkId;
    const reqId = ++loadRequestIdRef.current;

    setLoading(true);
    setFeedback(null);
    setEditingId(null);
    setIsCreatingForLine(null);
    setIsCreatingInPanel(false);

    const padPage = String(page).padStart(3, '0');
    const basePath = getBasePath();

    // STRICT WORK SEPARATION:
    // Ulysses and any third-party literary works load EXCLUSIVELY from /annotations/<workId>/page_<PPP>.json.
    // Finnegans Wake loads from /annotations/finneganswake/page_<PPP>.json, /annotations/finnegans-wake/page_<PPP>.json, or /annotations/page_<PPP>.json.
    // Under NO circumstances may a non-FW work ever fall back to /annotations/page_<PPP>.json.
    const normWork = (w: string | undefined) => (w || '').replace(/[-_\s]/g, '').toLowerCase();
    const isFW = normWork(activeWorkId) === 'finneganswake' || normWork(activeWorkId) === 'fw';
    const candidateUrls: string[] = [];
    if (isFW) {
      candidateUrls.push(`${basePath}/annotations/finneganswake/page_${padPage}.json`);
      candidateUrls.push(`${basePath}/annotations/finnegans-wake/page_${padPage}.json`);
      candidateUrls.push(`${basePath}/annotations/page_${padPage}.json`);
    } else {
      candidateUrls.push(`${basePath}/annotations/${activeWorkId}/page_${padPage}.json`);
    }

    try {
      let json: (Omit<PageAnnotationsData, 'annotations'> & { annotations?: AnnotationItem[] }) | null = null;
      for (const url of candidateUrls) {
        try {
          const res = await fetch(url);
          if (res.ok) {
            const parsed = (await res.json()) as Omit<PageAnnotationsData, 'annotations'> & { annotations?: AnnotationItem[] };
            const fileWork = parsed.work || (isFW ? 'finneganswake' : '');
            const isMatch = isFW ? (normWork(fileWork) === 'finneganswake') : (fileWork === activeWorkId);
            if (isMatch) {
              json = parsed;
              break;
            } else {
              console.warn(`Work mismatch for ${url}: expected "${activeWorkId}", got "${fileWork}". Discarding.`);
            }
          }
        } catch {
          // Try next candidate url
        }
      }

      if (reqId !== loadRequestIdRef.current) return;

      if (json) {
        // Extra safeguard: filter out any individual annotations tagged for a different work
        const validAnnotations = (json.annotations || []).filter(
          (ann) => !ann.work || ann.work === activeWorkId
        );
        setAnnotationsData({
          ...json,
          work: activeWorkId,
          annotations: validAnnotations,
        });
      } else {
        // Create empty structure if file not found for this work
        const { book, chapter } = getBookAndChapterInfo(page, activeWorkId);
        setAnnotationsData({
          schema_version: '1.0.0',
          work: activeWorkId,
          book,
          chapter,
          page_number: page,
          annotations: [],
        });
      }
    } catch (err: unknown) {
      if (reqId !== loadRequestIdRef.current) return;
      console.error(`Failed to load annotations for ${activeWorkId} page ${page}:`, err);
      const { book, chapter } = getBookAndChapterInfo(page, activeWorkId);
      setAnnotationsData({
        schema_version: '1.0.0',
        work: activeWorkId,
        book,
        chapter,
        page_number: page,
        annotations: [],
      });
    }

    // If EPUB is loaded in browser memory for this work, load text
    if (browserEpub.isLoaded(activeWorkId)) {
      const pageData = await browserEpub.getPage(page);
      if (reqId === loadRequestIdRef.current && pageData) {
        setLines(pageData.lines);
      }
    } else {
      if (reqId === loadRequestIdRef.current) {
        setLines([]);
      }
    }

    if (reqId === loadRequestIdRef.current) {
      setLoading(false);
    }
  };

  // Hydrate saved-EPUB cookie state after mount (cookies are client-only).
  // Initial work/page already come from the URL in their state initializers.
  const [epubCookieHydrated, setEpubCookieHydrated] = useState<boolean>(false);
  if (isMounted && !epubCookieHydrated) {
    setEpubCookieHydrated(true);
    const saved = readEpubCookie(currentWorkId);
    if (saved && saved.location) {
      setSavedEpubCookie(saved);
      setEpubLocation(saved.location);
    }
  }

  // On mount: scroll to a ?line= target and auto-load a saved EPUB URL.
  // External-system actions only; no synchronous state updates here.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const workParam = params.get('work') || initialWorkId;

    const l = parseInt(params.get('line') || '', 10);
    if (!isNaN(l)) {
      setTimeout(() => {
        const el = document.getElementById(`line-${l}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 350);
    }

    const saved = readEpubCookie(workParam);
    if (
      saved &&
      saved.location &&
      (saved.location.startsWith('http://') ||
        saved.location.startsWith('https://') ||
        saved.location.startsWith('/'))
    ) {
      loadEpubFromUrl(saved.location, saved.duration, saved.customDays, false, workParam).catch((err) => {
        console.warn('Auto-loading saved EPUB URL failed:', err);
      });
    }
    // Mount-only: loadEpubFromUrl is a hoisted function declaration and
    // initialWorkId is the mount-time prop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the page input in sync when the page changes (render adjustment;
  // user typing between page changes is untouched).
  const [prevPageForInput, setPrevPageForInput] = useState<number>(currentPage);
  if (currentPage !== prevPageForInput) {
    setPrevPageForInput(currentPage);
    setPageInput(String(currentPage));
  }

  useEffect(() => {
    // Data fetching for the new page/work: loadPageData is async and its
    // synchronous prologue only sets loading/reset state for the fetch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPageData(currentPage, currentWorkId);
    // loadPageData is redefined each render; page/work are its real inputs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage, currentWorkId]);

  const switchWork = (newWorkId: string) => {
    if (newWorkId === currentWorkId) return;
    setCurrentWorkId(newWorkId);
    const targetWork = getWork(newWorkId);
    const startP = newWorkId === 'finnegans-wake' ? 3 : targetWork.startPage;
    setCurrentPage(startP);
    setPageInput(String(startP));
    setAnnotationsData(null); // Clear previous annotations immediately

    // Check if the loaded EPUB is for this work. If not, reset EPUB state
    if (browserEpub.isLoaded() && browserEpub.getLoadedWorkId() !== newWorkId) {
      browserEpub.clear();
      setEpubLoaded(false);
      setEpubFileName('');
      setEpubLocation('');
      setLines([]);

      // Attempt to auto-load cookie for new work if one was saved
      const savedForNew = readEpubCookie(newWorkId);
      if (savedForNew && savedForNew.location) {
        setSavedEpubCookie(savedForNew);
        setEpubLocation(savedForNew.location);
        if (
          savedForNew.location.startsWith('http://') ||
          savedForNew.location.startsWith('https://') ||
          savedForNew.location.startsWith('/')
        ) {
          loadEpubFromUrl(savedForNew.location, savedForNew.duration, savedForNew.customDays, false, newWorkId).catch((err) => {
            console.warn('Auto-loading saved EPUB for new work failed:', err);
          });
        }
      } else {
        setSavedEpubCookie(null);
      }
    }

    if (typeof window !== 'undefined' && window.history.pushState) {
      const url = new URL(window.location.href);
      if (newWorkId !== 'finnegans-wake') {
        url.searchParams.set('work', newWorkId);
      } else {
        url.searchParams.delete('work');
      }
      url.searchParams.set('page', String(startP));
      url.searchParams.delete('line');
      window.history.pushState({}, '', url.toString());
    }
    loadPageData(startP, newWorkId);
  };

  const goToPage = (p: number, line?: number, targetWorkId?: string) => {
    const effectiveWorkId = targetWorkId || currentWorkId;
    if (targetWorkId && targetWorkId !== currentWorkId) {
      switchWork(targetWorkId);
    }
    const maxP = getWork(effectiveWorkId).totalPages || 628;
    const valid = Math.max(getWork(effectiveWorkId).startPage, Math.min(maxP, p));
    setCurrentPage(valid);
    setPageInput(String(valid));
    if (typeof window !== 'undefined' && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('page', String(valid));
      if (effectiveWorkId !== 'finnegans-wake') {
        url.searchParams.set('work', effectiveWorkId);
      } else {
        url.searchParams.delete('work');
      }
      if (line) {
        url.searchParams.set('line', String(line));
      } else {
        url.searchParams.delete('line');
      }
      window.history.replaceState({}, '', url.toString());
    }
    if (line) {
      setTimeout(() => {
        const el = document.getElementById(`line-${line}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
    }
  };

  useEffect(() => {
    registerNavigateHandler((p: number, l?: number, workId?: string) => {
      goToPage(p, l, workId);
    });
    registerEpubModalHandler(() => {
      setEpubModalOpen(true);
    });
    return () => {
      registerNavigateHandler(null);
      registerEpubModalHandler(null);
    };
  }, [currentWorkId, registerNavigateHandler, registerEpubModalHandler]);

  const handlePageChange = (p: number) => {
    const maxP = getWork(currentWorkId).totalPages || 628;
    if (p >= getWork(currentWorkId).startPage && p <= maxP) {
      goToPage(p);
    }
  };

  const handlePageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const maxP = getWork(currentWorkId).totalPages || 628;
    const parsed = parseInt(pageInput, 10);
    if (!isNaN(parsed) && parsed >= getWork(currentWorkId).startPage && parsed <= maxP) {
      goToPage(parsed);
    } else {
      setPageInput(String(currentPage));
    }
  };


  const isEpubHashError = (err: unknown): err is Error =>
    err instanceof Error &&
    (err.name === 'EpubHashMismatchError' || err.name === 'EpubHashVerificationError');

  // Load EPUB from URL with user-specified duration saved in cookie
  async function loadEpubFromUrl(
    url: string,
    duration: CookieDuration = 'forever',
    customDays?: number,
    showFeedback: boolean = true,
    workIdToUse?: string,
    options?: { allowHashMismatch?: boolean }
  ): Promise<boolean> {
    const activeWorkId = workIdToUse || currentWorkId;
    try {
      setLoading(true);
      if (showFeedback) {
        setFeedback({ type: 'info', message: `Fetching and indexing EPUB from ${url}...` });
      }
      const pageCount = await browserEpub.parseFromUrl(url, undefined, activeWorkId, options);
      setEpubLoaded(true);
      const fname = browserEpub.getLoadedFileName();
      setEpubFileName(fname);
      setEpubLocation(url);

      const payload: EpubCookiePayload = {
        version: '1.0.0',
        location: url,
        sourceType: 'url',
        fileName: fname,
        workId: activeWorkId,
        savedAt: new Date().toISOString(),
        duration,
        customDays,
      };
      writeEpubCookie(payload);
      setSavedEpubCookie(payload);

      const pageData = await browserEpub.getPage(currentPage);
      if (pageData) {
        setLines(pageData.lines);
      }

      if (showFeedback) {
        setFeedback({
          type: 'success',
          message: `Successfully loaded EPUB (${pageCount} pages parsed) and saved location in cookie (${getDurationLabel(duration, customDays)})!`,
        });
      }
      return true;
    } catch (err: unknown) {
      console.error('Error fetching EPUB from URL:', err);
      // The parse failed: drop the stale "loaded" state (parseFile already
      // cleared the service) so the reader does not claim a book is loaded.
      setEpubLoaded(false);
      if (isEpubHashError(err)) {
        // Checksum mismatch / unverifiable: fail closed and surface it.
        // Rethrow so EpubSourceModal can offer the explicit override;
        // non-modal callers catch and the feedback explains the path.
        if (showFeedback) {
          setFeedback({
            type: 'error',
            message: `${err.message} Open EPUB Source to load it with an explicit checksum override.`,
          });
        }
        throw err;
      }
      if (showFeedback) {
        setFeedback({
          type: 'error',
          message: `Failed to fetch EPUB: ${err instanceof Error ? err.message : String(err)}`,
        });
      }
      return false;
    } finally {
      setLoading(false);
    }
  }

  // Load EPUB from local File and remember reference in cookie
  const loadEpubFromFile = async (
    file: File,
    duration: CookieDuration = 'forever',
    customDays?: number,
    workIdToUse?: string,
    options?: { allowHashMismatch?: boolean }
  ): Promise<boolean> => {
    const activeWorkId = workIdToUse || currentWorkId;
    try {
      setLoading(true);
      setFeedback({ type: 'info', message: `Unpacking and indexing ${file.name} in browser memory...` });
      const pageCount = await browserEpub.parseFile(file, file.name, undefined, activeWorkId, options);
      setEpubLoaded(true);
      setEpubFileName(file.name);
      setEpubLocation(file.name);

      const payload: EpubCookiePayload = {
        version: '1.0.0',
        location: file.name,
        sourceType: 'file-name',
        fileName: file.name,
        workId: activeWorkId,
        savedAt: new Date().toISOString(),
        duration,
        customDays,
      };
      writeEpubCookie(payload);
      setSavedEpubCookie(payload);

      const pageData = await browserEpub.getPage(currentPage);
      if (pageData) {
        setLines(pageData.lines);
      }

      setFeedback({
        type: 'success',
        message: `Successfully loaded ${file.name} (${pageCount} pages parsed) and remembered in cookie (${getDurationLabel(duration, customDays)})!`,
      });
      return true;
    } catch (err: unknown) {
      console.error('Error parsing EPUB file:', err);
      // The parse failed: drop the stale "loaded" state (parseFile already
      // cleared the service) so the reader does not claim a book is loaded.
      setEpubLoaded(false);
      if (isEpubHashError(err)) {
        setFeedback({
          type: 'error',
          message: `${err.message} Re-select the file in EPUB Source to load it with an explicit checksum override.`,
        });
        throw err;
      }
      setFeedback({
        type: 'error',
        message: `Failed to parse EPUB archive: ${err instanceof Error ? err.message : String(err)}`,
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleClearEpubCookie = () => {
    deleteEpubCookie();
    setSavedEpubCookie(null);
    setFeedback({ type: 'info', message: 'EPUB location cookie cleared.' });
  };

  // Handle EPUB file upload from hidden file input
  const handleEpubFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      await loadEpubFromFile(files[0]);
    } catch (err) {
      // Checksum refusal: feedback is set; open EPUB Source so the user
      // can re-select the file and explicitly override if they choose.
      if (isEpubHashError(err)) setEpubModalOpen(true);
    }
  };

  // Save annotation (in-memory update with export capability)
  const handleSaveAnnotation = async (updated: AnnotationItem) => {
    if (!annotationsData) return;

    const existingIndex = annotationsData.annotations.findIndex((a) => a.id === updated.id);
    const newAnnotations = [...annotationsData.annotations];

    if (existingIndex >= 0) {
      newAnnotations[existingIndex] = updated;
    } else {
      newAnnotations.push(updated);
    }
    newAnnotations.sort((a, b) => a.line_number - b.line_number);

    const payload: PageAnnotationsData = {
      ...annotationsData,
      annotations: newAnnotations,
    };

    setAnnotationsData(payload);
    setEditingId(null);
    setIsCreatingForLine(null);
    setIsCreatingInPanel(false);
    setSelectedAnnotationId(updated.id);

    setFeedback({
      type: 'success',
      message: `Annotation ${updated.id} drafted in browser! Click "Export JSON" to download the updated page file, or copy the PR snippet.`,
    });
  };

  const handleDeleteAnnotation = async (id: string) => {
    if (!annotationsData) return;
    if (!confirm('Remove this annotation from the current view?')) return;

    const newAnnotations = annotationsData.annotations.filter((a) => a.id !== id);
    setAnnotationsData({
      ...annotationsData,
      annotations: newAnnotations,
    });
    setFeedback({ type: 'info', message: 'Annotation removed from current view.' });
  };

  const exportCurrentPageJson = () => {
    if (!annotationsData) return;
    const jsonStr = JSON.stringify(annotationsData, null, 2) + '\n';
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `page_${String(currentPage).padStart(3, '0')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyAnnotationSnippet = (ann: AnnotationItem) => {
    navigator.clipboard.writeText(JSON.stringify(ann, null, 2));
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  // Annotations layering, filtering & metadata extraction
  const allPageAnnotations = useMemo(() => annotationsData?.annotations || [], [annotationsData]);

  const availableAuthors = useMemo(() => getUniqueAuthors(allPageAnnotations), [allPageAnnotations]);
  const availableTags = useMemo(() => getUniqueTags(allPageAnnotations), [allPageAnnotations]);

  const annotationLayers = useMemo(() => {
    return groupAndSortAnnotations(allPageAnnotations, {
      groupBy: layerGroupBy,
      sortBy,
      searchQuery,
      selectedAuthor,
      selectedTag,
      selectedRegister,
    });
  }, [allPageAnnotations, layerGroupBy, sortBy, searchQuery, selectedAuthor, selectedTag, selectedRegister]);

  const filteredAnnotations = useMemo(() => {
    if (layerGroupBy === 'none') {
      return annotationLayers[0]?.items || [];
    }
    const seen = new Set<string>();
    const list: AnnotationItem[] = [];
    for (const group of annotationLayers) {
      for (const item of group.items) {
        if (!seen.has(item.id)) {
          seen.add(item.id);
          list.push(item);
        }
      }
    }
    return list;
  }, [annotationLayers, layerGroupBy]);

  const totalFilteredCount = filteredAnnotations.length;

  const toggleLayerCollapse = (layerId: string) => {
    setCollapsedLayers((prev) => ({
      ...prev,
      [layerId]: !prev[layerId],
    }));
  };

  const expandAllLayers = () => {
    setCollapsedLayers({});
  };

  const collapseAllLayers = () => {
    const next: Record<string, boolean> = {};
    for (const group of annotationLayers) {
      next[group.id] = true;
    }
    setCollapsedLayers(next);
  };

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
    selectedRegister !== 'all' ||
    selectedAuthor !== 'all' ||
    selectedTag !== 'all'
  );

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedRegister('all');
    setSelectedAuthor('all');
    setSelectedTag('all');
  };

  // Hover popup handlers
  const handlePhraseMouseEnter = (
    phrase: string,
    lineNumber: number,
    annotations: AnnotationItem[],
    targetEl: HTMLElement
  ) => {
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
      popupTimeoutRef.current = null;
    }
    const rect = targetEl.getBoundingClientRect();
    setHoverPopup({
      phrase,
      pageNumber: currentPage,
      lineNumber,
      annotations,
      anchorRect: {
        top: rect.top,
        bottom: rect.bottom,
        left: rect.left,
        right: rect.right,
        width: rect.width,
        height: rect.height,
      },
    });
  };

  const handlePhraseMouseLeave = () => {
    popupTimeoutRef.current = setTimeout(() => {
      setHoverPopup(null);
    }, 220);
  };

  const handlePopupMouseEnter = () => {
    if (popupTimeoutRef.current) {
      clearTimeout(popupTimeoutRef.current);
      popupTimeoutRef.current = null;
    }
  };

  const handlePopupMouseLeave = () => {
    popupTimeoutRef.current = setTimeout(() => {
      setHoverPopup(null);
    }, 220);
  };

  const handleSelectAnnotationFromPopup = (id: string) => {
    setSelectedAnnotationId(id);
    // Expand layer if currently collapsed
    setCollapsedLayers((prev) => {
      const updated = { ...prev };
      for (const group of annotationLayers) {
        if (group.items.some((item) => item.id === id) && updated[group.id]) {
          delete updated[group.id];
        }
      }
      return updated;
    });

    if (isFullscreen) {
      setFullscreenShowNotes(true);
    }
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // Keyboard navigation & Fullscreen shortcut (F to toggle, Esc to exit)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShowShortcutsModal((prev) => !prev);
      } else if ((e.key === 'c' || e.key === 'C') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        setShowCitationModal((prev) => !prev);
      } else if ((e.key === 'm' || e.key === 'M') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleCurrentPageRead();
      } else if ((e.key === 'b' || e.key === 'B') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleBookmark(currentPage, undefined, undefined, undefined, currentWorkId);
      } else if ((e.key === 'f' || e.key === 'F') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        if (hoverPopup) {
          setHoverPopup(null);
        } else if (showCitationModal) {
          setShowCitationModal(false);
        } else if (showShortcutsModal) {
          setShowShortcutsModal(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => {});
          }
        }
      } else if (e.key === 'ArrowRight' || e.key === 'n') {
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'p') {
        goToPage(currentPage - 1);
      } else if (isFullscreen && (e.key === '+' || e.key === '=')) {
        setFullscreenFontSize((prev) => Math.min(26, prev + 2));
      } else if (isFullscreen && (e.key === '-' || e.key === '_')) {
        setFullscreenFontSize((prev) => Math.max(14, prev - 2));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, hoverPopup, currentPage, showCitationModal, showShortcutsModal]);

  // Sync state if user exits native fullscreen via browser Esc
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isFullscreen]);

  // Render annotated line with hover popups
  const renderAnnotatedLineText = (l: PageLine, lineAnns: AnnotationItem[]) => {
    const segments = segmentAnnotatedLine(l.text, lineAnns);
    return (
      <p className="flex-1 font-serif wf-reader-line">
        {segments.map((seg, idx) => {
          if (seg.type === 'text') {
            return <span key={idx}>{seg.text}</span>;
          }
          return (
            <span
              key={idx}
              tabIndex={0}
              role="button"
              className="wf-annotated-phrase"
              title={`Hover to see ${seg.annotations.length} annotation${seg.annotations.length > 1 ? 's' : ''}`}
              onMouseEnter={(e) =>
                handlePhraseMouseEnter(seg.phrase, l.line, seg.annotations, e.currentTarget)
              }
              onMouseLeave={handlePhraseMouseLeave}
              onFocus={(e) =>
                handlePhraseMouseEnter(seg.phrase, l.line, seg.annotations, e.currentTarget)
              }
              onBlur={handlePhraseMouseLeave}
              onClick={() => {
                if (seg.annotations[0]) {
                  handleSelectAnnotationFromPopup(seg.annotations[0].id);
                }
              }}
            >
              {seg.text}
            </span>
          );
        })}
      </p>
    );
  };

  // Render an individual annotation card with interactive actions
  const renderAnnotationCard = (ann: AnnotationItem) => {
    const isSelected = selectedAnnotationId === ann.id;
    const isEditing = editingId === ann.id;

    if (isEditing) {
      return (
        <InlineEditor
          key={ann.id}
          pageNumber={currentPage}
          annotation={ann}
          onSave={handleSaveAnnotation}
          onDelete={handleDeleteAnnotation}
          onCancel={() => setEditingId(null)}
        />
      );
    }

    const primaryAuthor = extractPrimaryAuthor(ann.sources);

    return (
      <div
        key={ann.id}
        id={ann.id}
        onClick={() => setSelectedAnnotationId(ann.id)}
        className={`p-4 rounded-xl border transition-all text-xs font-sans space-y-2.5 ${
          isSelected
            ? 'bg-slate-900 border-indigo-500/50 shadow-lg ring-1 ring-indigo-500/30'
            : 'bg-slate-950/70 border-slate-800/90 hover:border-slate-700'
        }`}
      >
        {/* Header: Coordinate + ID + Scholar Badge + Actions */}
        <div className="flex items-center justify-between pb-1.5 border-b border-slate-800/80">
          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
            <span className="font-mono text-emerald-400 font-bold bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30 text-[11px]">
              Line {String(ann.line_number).padStart(2, '0')}
            </span>
            <span className="font-mono text-slate-500 text-[10px]">
              {ann.id}
            </span>
            {primaryAuthor && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedAuthor(selectedAuthor === primaryAuthor ? 'all' : primaryAuthor);
                }}
                className={`text-[10px] font-medium px-2 py-0.5 rounded transition-colors cursor-pointer ${
                  selectedAuthor === primaryAuthor
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/50'
                    : 'bg-slate-900/80 text-slate-400 hover:text-emerald-300 border border-slate-800'
                }`}
                title={`Filter layer by scholar: ${primaryAuthor}`}
              >
                {primaryAuthor}
              </button>
            )}
          </div>
          <div className="flex items-center space-x-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                copyAnnotationSnippet(ann);
              }}
              className="p-1 rounded text-slate-500 hover:text-slate-300 transition-colors"
              title="Copy JSON snippet"
            >
              <Copy className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setEditingId(ann.id);
              }}
              className="text-[11px] text-slate-400 hover:text-slate-200 px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
            >
              Edit
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPrModalAnnotation(ann);
              }}
              className="inline-flex items-center space-x-1 text-[11px] text-indigo-300 hover:text-white px-2 py-0.5 rounded bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 transition-colors cursor-pointer"
              title="Submit Pull Request for this annotation on GitHub"
            >
              <GitPullRequest className="w-3 h-3 text-indigo-400" />
              <span>PR</span>
            </button>
          </div>
        </div>

        {/* Target Phrase */}
        <div className="font-serif text-sm font-semibold text-amber-200">
          &ldquo;{ann.target_phrase}&rdquo;
        </div>

        {/* Gloss Body */}
        <p className="text-slate-300 leading-relaxed text-xs">
          {ann.annotation_text}
        </p>

        {/* Badges / Categories - Click to filter by tag */}
        <div className="flex flex-wrap gap-1 pt-1">
          {ann.categories.map((cat) => {
            const isTagActive = selectedTag === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTag(isTagActive ? 'all' : cat);
                }}
                className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                  isTagActive
                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-semibold'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-amber-200'
                }`}
                title={`Filter by tag #${cat}`}
              >
                #{cat}
              </button>
            );
          })}
        </div>

        {/* Cross references */}
        {ann.cross_references && ann.cross_references.length > 0 && (
          <div className="text-[11px] text-slate-400 flex items-center space-x-1 font-mono pt-1">
            <CornerDownRight className="w-3 h-3 text-indigo-400 flex-shrink-0" />
            <span>Refs: </span>
            {ann.cross_references.map((ref) => {
              const refPage = parseInt(ref.split('.')[0], 10);
              return (
                <button
                  key={ref}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!isNaN(refPage)) goToPage(refPage);
                  }}
                  className="text-indigo-400 hover:underline hover:text-indigo-300"
                >
                  {ref}
                </button>
              );
            })}
          </div>
        )}

        {/* Academic Sources */}
        {ann.sources && ann.sources.length > 0 && (
          <div className="text-[10px] text-slate-500 italic pt-1 border-t border-slate-900">
            Source: {ann.sources.join('; ')}
          </div>
        )}

        {/* External Scholarly Portals & Facsimiles */}
        {ann.external_links && ann.external_links.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-900">
            <span className="text-[10px] text-cyan-400 font-medium flex items-center gap-1">
              <ExternalLink className="w-2.5 h-2.5" />
              Portals:
            </span>
            {ann.external_links.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1 text-[10px] px-1.5 py-0.5 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/50 hover:bg-cyan-900/80 hover:text-cyan-200 transition-colors"
                title={`Open ${link.title}`}
              >
                <span>{link.title}</span>
                <ExternalLink className="w-2.5 h-2.5 opacity-60" />
              </a>
            ))}
          </div>
        )}

        {/* Contributors */}
        <div className="text-[10px] text-slate-600 font-mono">
          By: {ann.contributors.join(', ')}
        </div>
      </div>
    );
  };

  const bookInfo = getBookAndChapterInfo(currentPage, currentWorkId);
  const activeWork = getWork(currentWorkId);
  const seriesNeighbors = getSeriesNeighbors(currentWorkId);
  const maxPages = activeWork.totalPages || 628;
  const activeRegisters = activeWork.registers && activeWork.registers.length > 0 ? activeWork.registers : ANALYTICAL_REGISTERS;

  return (
    <div className="flex flex-col flex-1 min-h-screen transition-colors" style={{ backgroundColor: 'var(--wf-bg)' }}>
      {/* 1. Header Toolbar */}
      <header className="sticky top-16 z-30 wf-card-surface backdrop-blur-md border-b border-slate-800 px-4 py-3 shadow-md transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Left: Work Selector & Breadcrumb */}
          <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center space-x-2">
              <select
                aria-label="Select Literary Work"
                value={currentWorkId}
                onChange={(e) => switchWork(e.target.value)}
                className="bg-slate-900 border border-slate-700 hover:border-slate-600 text-xs font-semibold text-white rounded-lg px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer shadow-sm"
              >
                {getAllWorks().map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.shortTitle}: {w.title} ({w.year})
                  </option>
                ))}
              </select>
              {seriesNeighbors && (
                <div className="hidden md:flex items-center space-x-1.5 text-[11px] font-mono" aria-label={`${seriesNeighbors.series.title} volume navigation`}>
                  {seriesNeighbors.previous ? (
                    <button
                      type="button"
                      onClick={() => switchWork(seriesNeighbors.previous!.id)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
                      title={`Previous volume: ${seriesNeighbors.previous.title}`}
                    >
                      &larr; {seriesNeighbors.previous.shortTitle}
                    </button>
                  ) : (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-600 border border-slate-800">&larr;</span>
                  )}
                  <span className="text-slate-500" title={seriesNeighbors.series.title}>
                    {seriesNeighbors.series.title} {seriesNeighbors.index + 1}/{seriesNeighbors.total}
                  </span>
                  {seriesNeighbors.next ? (
                    <button
                      type="button"
                      onClick={() => switchWork(seriesNeighbors.next!.id)}
                      className="px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors cursor-pointer"
                      title={`Next volume: ${seriesNeighbors.next.title}`}
                    >
                      {seriesNeighbors.next.shortTitle} &rarr;
                    </button>
                  ) : (
                    <span className="px-1.5 py-0.5 rounded bg-slate-900 text-slate-600 border border-slate-800">&rarr;</span>
                  )}
                </div>
              )}

              <div className="flex items-center space-x-2">
                <span className="font-serif font-bold text-sm sm:text-base text-emerald-400">
                  {currentWorkId !== 'finnegans-wake' && currentWorkId !== 'neuromancer' && currentWorkId !== 'nm'
                    ? bookInfo.chapterTitle
                    : (currentWorkId === 'neuromancer' || currentWorkId === 'nm')
                    ? `Part ${bookInfo.bookRoman}, Chapter ${bookInfo.chapter}`
                    : `Book ${bookInfo.bookRoman}, Chapter ${bookInfo.chapter}`}
                </span>
                <span className="hidden sm:inline text-slate-500">&bull;</span>
                <span className="hidden sm:inline text-xs text-slate-400 italic truncate max-w-[200px]">
                  {currentWorkId === 'ulysses' ? (bookInfo.subtitle || '') : bookInfo.chapterTitle}
                </span>
                {(currentWorkId === 'finnegans-wake' || currentWorkId === 'fw') && (
                  <div className="hidden lg:flex items-center space-x-1.5 ml-2">
                    <Link
                      href="/sigla"
                      className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-rose-950/60 hover:bg-rose-900/60 text-rose-300 border border-rose-500/40 text-[10px] font-mono transition-colors"
                      title="Sigla Constellation Graph"
                    >
                      <Sparkles className="w-3 h-3 text-rose-400" />
                      <span>Sigla</span>
                    </Link>
                    <Link
                      href="/vico"
                      className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-emerald-950/60 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/40 text-[10px] font-mono transition-colors"
                      title="Viconian Historical Cycles Wheel"
                    >
                      <RotateCw className="w-3 h-3 text-emerald-400" />
                      <span>Vico</span>
                    </Link>
                    <Link
                      href="/thunders"
                      className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-amber-950/60 hover:bg-amber-900/60 text-amber-300 border border-amber-500/40 text-[10px] font-mono transition-colors"
                      title="10 Thunderwords Laboratory"
                    >
                      <Zap className="w-3 h-3 text-amber-400" />
                      <span>Thunders</span>
                    </Link>
                  </div>
                )}
                {(currentWorkId === 'neuromancer' || currentWorkId === 'nm') && (
                  <Link
                    href="/schemas/neuromancer"
                    className="hidden lg:inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-cyan-950/60 hover:bg-cyan-900/60 text-cyan-300 border border-cyan-500/40 text-[10px] font-mono transition-colors ml-2"
                    title="Open Neuromancer Matrix Dossier & Schemata"
                  >
                    <Terminal className="w-3 h-3 text-cyan-400" />
                    <span>Matrix Dossier</span>
                  </Link>
                )}
                {currentWorkId !== 'finnegans-wake' && currentWorkId !== 'ulysses' && currentWorkId !== 'neuromancer' && (
                  <Link
                    href={`/schemas/${currentWorkId}`}
                    className="hidden lg:inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-fuchsia-950/60 hover:bg-fuchsia-900/60 text-fuchsia-300 border border-fuchsia-500/40 text-[10px] font-mono transition-colors ml-2"
                    title={`Open ${activeWork?.title} Dossier & Schemata`}
                  >
                    <Terminal className="w-3 h-3 text-fuchsia-400" />
                    <span>Dossier</span>
                  </Link>
                )}
                {currentWorkId === 'ulysses' && (
                  <Link
                    href="/schemas/ulysses"
                    className="hidden lg:inline-flex items-center space-x-1 px-1.5 py-0.5 rounded bg-indigo-950/60 hover:bg-indigo-900/60 text-indigo-300 border border-indigo-500/40 text-[10px] font-mono transition-colors ml-2"
                    title="Open Ulysses Linati/Gilbert Schemata"
                  >
                    <Compass className="w-3 h-3 text-indigo-400" />
                    <span>Linati Schema</span>
                  </Link>
                )}
              </div>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              Page {currentPage} / {maxPages}
            </span>

            {/* Read Page Toggle */}
            <button
              onClick={toggleCurrentPageRead}
              className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[11px] font-medium transition-all cursor-pointer ${
                isCurrentPageRead
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700'
              }`}
              title={isCurrentPageRead ? 'Mark page as unread' : 'Mark page as read'}
              aria-label={isCurrentPageRead ? 'Mark as unread' : 'Mark as read'}
            >
              <CheckCircle2 className={`w-3 h-3 ${isCurrentPageRead ? 'text-emerald-400' : 'text-slate-500'}`} />
              <span>{isCurrentPageRead ? 'Read' : 'Mark Read'}</span>
            </button>

            {/* Progress Indicator */}
            <div className="hidden xl:flex items-center space-x-1.5 text-[11px] text-slate-400 font-mono">
              <span>Read: {readPages.length}/{maxPages} ({((readPages.length / maxPages) * 100).toFixed(0)}%)</span>
              <div className="w-12 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-slate-700/50">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                  style={{ width: `${Math.min(100, (readPages.length / maxPages) * 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Center: Page Navigation Controls */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage <= 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 transition-colors"
              title="Previous Page (p)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <form onSubmit={handlePageSubmit} className="flex items-center space-x-1.5">
              <span className="text-xs text-slate-400 font-mono">Page</span>
              <input
                type="number"
                min={1}
                max={maxPages}
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                className="w-16 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-center text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="px-2 py-1 text-xs rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-medium transition-colors"
              >
                Go
              </button>
            </form>

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage >= maxPages}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white disabled:opacity-40 transition-colors"
              title="Next Page (n)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: EPUB Loader & View Controls */}
          <div className="flex items-center space-x-2">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleEpubFileUpload}
              accept=".epub"
              className="hidden"
            />
            <div className="inline-flex rounded-lg shadow-sm">
              <button
                onClick={() => (epubLoaded ? setEpubModalOpen(true) : fileInputRef.current?.click())}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-l-lg text-xs font-medium transition-all ${
                  epubLoaded
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/30'
                }`}
                title={
                  epubLoaded
                    ? `EPUB Loaded: ${epubFileName} (${savedEpubCookie ? `Location saved in cookie: ${savedEpubCookie.location}` : 'No cookie saved'})`
                    : 'Load Local EPUB File'
                }
              >
                <FileUp className="w-3.5 h-3.5" />
                <span>{epubLoaded ? 'EPUB Loaded' : 'Load EPUB'}</span>
              </button>
              <button
                onClick={() => setEpubModalOpen(true)}
                className={`px-2 py-1.5 rounded-r-lg border-l text-xs transition-colors cursor-pointer ${
                  epubLoaded
                    ? 'bg-emerald-900/70 hover:bg-emerald-800 text-emerald-200 border border-emerald-500/40 border-l-emerald-500/20'
                    : 'bg-indigo-700 hover:bg-indigo-600 text-white border-l-indigo-500/30'
                }`}
                title="EPUB Source Location & Cookie Persistence Settings"
                aria-label="EPUB Source Location & Cookie Persistence Settings"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={exportCurrentPageJson}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
              title="Download page JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Export</span>
            </button>

            <Link
              href="/schemas"
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 transition-colors"
              title="Open Critical Schemata & Apparatus Hub"
            >
              <Compass className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden md:inline">Schemata</span>
            </Link>

            <button
              onClick={() => (isCreatingInPanel ? setIsCreatingInPanel(false) : beginCreatingAnnotation(null))}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-emerald-400 hover:text-emerald-300 border border-slate-700 transition-colors cursor-pointer"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Note</span>
            </button>

            {/* Quick Toggle Bookmark for Current Page */}
            <button
              onClick={() => toggleBookmark(currentPage, undefined, undefined, undefined, currentWorkId)}
              className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isPageBookmarked(currentPage, currentWorkId)
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
              }`}
              title={
                isPageBookmarked(currentPage, currentWorkId)
                  ? 'Page is bookmarked in cookie (click to remove)'
                  : 'Bookmark current page in cookie'
              }
            >
              <Bookmark
                className={`w-3.5 h-3.5 ${
                  isPageBookmarked(currentPage, currentWorkId) ? 'fill-amber-400 text-amber-400' : ''
                }`}
              />
              <span className="hidden sm:inline">
                {isPageBookmarked(currentPage, currentWorkId) ? 'Bookmarked' : 'Bookmark'}
              </span>
            </button>

            {/* Universal Search Button */}
            <button
              type="button"
              onClick={() => openSearch()}
              className="inline-flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
              title="Search entire text and annotations (Ctrl+F or /)"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden md:inline-block px-1 py-0.2 text-[9px] font-mono text-slate-400 bg-slate-900 rounded border border-slate-700/80">
                Ctrl+F
              </kbd>
            </button>

            {/* Open Bookmarks List / Cookie Retention Manager */}
            <button
              onClick={() => setShowBookmarksModal(true)}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
              title="Saved bookmarks stored in cookie"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">Bookmarks</span>
              {bookmarks.length > 0 && (
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                  {bookmarks.length}
                </span>
              )}
            </button>

            {/* Academic Citation Modal Button */}
            <button
              onClick={() => setShowCitationModal(true)}
              className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
              title="Cite this page in MLA, Chicago, APA, or BibTeX (Press C)"
            >
              <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Cite</span>
              <kbd className="hidden lg:inline-block px-1 py-0.2 text-[9px] font-mono text-slate-400 bg-slate-900 rounded border border-slate-700/80">
                C
              </kbd>
            </button>

            {/* Keyboard Shortcuts Dialog */}
            <button
              onClick={() => setShowShortcutsModal(true)}
              className="inline-flex items-center space-x-1 px-2 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-slate-200 border border-slate-700 transition-colors cursor-pointer"
              title="Keyboard Shortcuts Cheat-sheet (Press ?)"
            >
              <Keyboard className="w-3.5 h-3.5" />
              <kbd className="px-1 py-0.2 text-[9px] font-mono text-slate-300 bg-slate-900 rounded border border-slate-700/80">
                ?
              </kbd>
            </button>
 
            {/* Dual-Pane Comparative Split Reader Button */}
            <button
              type="button"
              onClick={() => setIsDualPane(!isDualPane)}
              className={`inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                isDualPane
                  ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 shadow-sm'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border-slate-700'
              }`}
              title="Toggle Dual-Pane Comparative Split Reader (Ouroboros & Intertextual Explorer)"
            >
              <Columns className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{isDualPane ? 'Split Active' : 'Split'}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all cursor-pointer"
              title="Enter Fullscreen Zen Reading Mode (Press F)"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Fullscreen</span>
            </button>
          </div>
        </div>

        {/* Work-Specific Schema Banner (e.g. Ulysses Gilbert/Linati Schema) */}
        {bookInfo.schemaDetails && (
          <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-800/80 flex items-center flex-wrap gap-2 text-[11px] text-slate-400">
            <span className="text-indigo-400 font-semibold flex items-center space-x-1">
              <span>Gilbert/Linati Schema:</span>
            </span>
            {bookInfo.schemaDetails.time && (
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <strong className="text-slate-400 font-normal">Hour:</strong> {bookInfo.schemaDetails.time}
              </span>
            )}
            {bookInfo.schemaDetails.scene && (
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <strong className="text-slate-400 font-normal">Scene:</strong> {bookInfo.schemaDetails.scene}
              </span>
            )}
            {bookInfo.schemaDetails.homericCorrespondent && (
              <span className="px-2 py-0.5 rounded bg-indigo-950/60 border border-indigo-500/40 text-indigo-300">
                <strong className="text-indigo-400 font-normal">Homer:</strong> {bookInfo.schemaDetails.homericCorrespondent}
              </span>
            )}
            {bookInfo.schemaDetails.organ && bookInfo.schemaDetails.organ !== 'None' && (
              <span className="px-2 py-0.5 rounded bg-rose-950/60 border border-rose-500/40 text-rose-300">
                <strong className="text-rose-400 font-normal">Organ:</strong> {bookInfo.schemaDetails.organ}
              </span>
            )}
            {bookInfo.schemaDetails.art && bookInfo.schemaDetails.art !== 'None' && (
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <strong className="text-slate-400 font-normal">Art:</strong> {bookInfo.schemaDetails.art}
              </span>
            )}
            {bookInfo.schemaDetails.color && bookInfo.schemaDetails.color !== 'None' && (
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <strong className="text-slate-400 font-normal">Color:</strong> {bookInfo.schemaDetails.color}
              </span>
            )}
            {bookInfo.schemaDetails.symbol && (
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
                <strong className="text-slate-400 font-normal">Symbol:</strong> {bookInfo.schemaDetails.symbol}
              </span>
            )}
            {bookInfo.schemaDetails.technique && (
              <span className="px-2 py-0.5 rounded bg-amber-950/50 border border-amber-500/30 text-amber-300">
                <strong className="text-amber-400 font-normal">Technique:</strong> {bookInfo.schemaDetails.technique}
              </span>
            )}
          </div>
        )}
      </header>

      {/* 2. Feedback Alert Banner */}
      {feedback && (
        <div className={`px-4 py-2 text-xs flex items-center justify-between border-b ${
          feedback.type === 'success'
            ? 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200'
            : feedback.type === 'error'
            ? 'bg-red-950/80 border-red-500/40 text-red-200'
            : 'bg-indigo-950/80 border-indigo-500/40 text-indigo-200'
        }`}>
          <div className="max-w-7xl mx-auto flex items-center space-x-2 w-full">
            <Info className="w-4 h-4 flex-shrink-0" />
            <span>{feedback.message}</span>
          </div>
          <button onClick={() => setFeedback(null)} className="text-slate-400 hover:text-white text-xs">
            &times;
          </button>
        </div>
      )}

      {/* 3. Main View: Dual-Pane Comparative or Single Split View */}
      {isDualPane ? (
        <div className="max-w-7xl mx-auto w-full px-4 py-6 flex-1">
          <DualPaneComparison
            primaryWorkId={currentWorkId}
            primaryPage={currentPage}
            primaryLines={lines}
            primaryAnnotations={allPageAnnotations}
            epubLoaded={epubLoaded}
            onNavigatePrimaryPage={goToPage}
            onSwitchPrimaryWork={switchWork}
            onClose={() => setIsDualPane(false)}
          />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto w-full px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
        {/* LEFT COLUMN: Book Text (or Local EPUB Prompt) */}
        <section className="lg:col-span-7 wf-reader-viewport border border-slate-800 rounded-2xl p-5 sm:p-7 shadow-xl space-y-4 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono text-slate-400">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-slate-200">
                JOYCE CANONICAL TEXT (PAGE {String(currentPage).padStart(3, '0')})
              </span>
            </div>
            {epubLoaded && (
              <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/30">
                Loaded: {epubFileName}
              </span>
            )}
          </div>

          {/* Acoustic Web Speech Synthesizer & Historic Joyce Player */}
          <AcousticPlayer
            pageNumber={currentPage}
            workId={currentWorkId}
            lines={
              lines.length > 0
                ? lines
                : allPageAnnotations.map((a) => ({
                    line: a.line_number,
                    line_number: a.line_number,
                    text: a.target_phrase
                      ? `Line ${a.line_number}: "${a.target_phrase}". ${a.annotation_text || ''}`
                      : `Line ${a.line_number}: ${a.annotation_text || ''}`,
                  }))
            }
            onActiveLineChange={setActiveSpokenLine}
          />

          {/* If EPUB is NOT loaded, show friendly notice and instructions */}
          {!epubLoaded ? (
            <div className="space-y-6">
              <div className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs space-y-3">
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {activeWork?.isPublicDomain
                      ? 'Public Domain Text Notice'
                      : currentWorkId === 'finnegans-wake'
                      ? 'U.S. Copyright Protection Notice (Title 17 U.S.C. § 107)'
                      : 'Copyright & Rights Notice'}
                  </span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  {currentWorkId === 'inferno' ? (
                    <>
                      Dante&apos;s <em>Inferno</em> in Longfellow&apos;s 1867 translation is in the <strong>Public Domain</strong>. Annotations are indexed by canto and verse line (Inf. canto.line); load the Project Gutenberg EPUB to read the poem alongside them.
                    </>
                  ) : currentWorkId === 'ulysses' ? (
                    <>
                      <em>Ulysses</em> (1922) is in the <strong>Public Domain</strong> worldwide. To read the authentic book text alongside these annotations, load an EPUB scan or use the one-click Internet Archive loader below.
                    </>
                  ) : currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? (
                    <>
                      <em>Neuromancer</em> (1984) is protected under international copyright law (&copy; William Gibson). To ensure complete legal compliance, this static website does not host or distribute the copyrighted book text.
                    </>
                  ) : currentWorkId !== 'finnegans-wake' ? (
                    <>
                      {activeWork?.copyrightNotice} Annotations are indexed as {activeWork?.citationFormat?.replace('{page}', activeWork?.divisionType || 'unit').replace('{line}', 'line')}. {activeWork?.epubSha256 ? 'Load the canonical EPUB; its SHA-256 checksum is verified against the pin.' : 'This site does not host or distribute the book text, and no canonical EPUB or checksum pin is registered — load your own EPUB file and its units will be mapped automatically.'}
                    </>
                  ) : (
                    <>
                      <em>Finnegans Wake</em> is protected under U.S. copyright law through <strong>December 31, 2035</strong>. To ensure complete legal compliance, this static website does not host or distribute the copyrighted book text.
                    </>
                  )}
                </p>
                <p className="text-slate-300 leading-relaxed">
                  All <strong>scholarly annotations and glosses</strong> are 100% open-source and displayed in the right panel. To read the authentic book text alongside these annotations, set your local EPUB or source URL (saved in your cookie for as long as you want):
                </p>

                {/* Cookie Saved EPUB Location Card */}
                {savedEpubCookie && (
                  <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-500/50 flex items-center justify-between flex-wrap gap-3 animate-in fade-in">
                    <div className="space-y-0.5">
                      <div className="flex items-center space-x-1.5 text-emerald-300 font-mono text-xs font-semibold">
                        <Link2 className="w-4 h-4 text-emerald-400" />
                        <span>EPUB Location in Cookie ({getDurationLabel(savedEpubCookie.duration, savedEpubCookie.customDays)}):</span>
                      </div>
                      <div className="text-[11px] font-mono text-emerald-400/90 truncate max-w-md">
                        {savedEpubCookie.location}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {savedEpubCookie.location.startsWith('http') || savedEpubCookie.location.startsWith('/') ? (
                        <button
                          onClick={() => { loadEpubFromUrl(savedEpubCookie.location, savedEpubCookie.duration, savedEpubCookie.customDays).catch(() => { /* feedback already shown */ }); }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-sm cursor-pointer"
                        >
                          Load from Saved Location
                        </button>
                      ) : (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-sm cursor-pointer"
                        >
                          Select {savedEpubCookie.fileName || 'Local File'}
                        </button>
                      )}
                      <button
                        onClick={() => setEpubModalOpen(true)}
                        className="px-2.5 py-1.5 rounded-lg text-xs border border-inherit/30 hover:bg-inherit/40 opacity-80 hover:opacity-100 transition-colors cursor-pointer"
                      >
                        Configure
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                    <div className="font-semibold text-white text-xs flex items-center space-x-1.5">
                      <FileUp className="w-3.5 h-3.5 text-emerald-400" />
                      <span>1: Load Local File</span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Select your downloaded EPUB from disk (saves reference in cookie):
                    </p>
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-all cursor-pointer"
                    >
                      Select .epub
                    </button>
                  </div>

                  <div className="p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2">
                    <div className="font-semibold text-white text-xs flex items-center space-x-1.5">
                      <Link2 className="w-3.5 h-3.5 text-cyan-400" />
                      <span>2: Set EPUB URL</span>
                    </div>
                    <p className="text-[11px] text-slate-400">
                      Configure EPUB URL or local server endpoint stored in cookie:
                    </p>
                    <button
                      onClick={() => setEpubModalOpen(true)}
                      className="w-full py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-all cursor-pointer"
                    >
                      Set Location URL
                    </button>
                  </div>

                  <div className={`p-3 rounded-lg border space-y-2 ${currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? 'bg-slate-900/90 border-cyan-500/40' : 'bg-slate-900 border-slate-800'}`}>
                    <div className="font-semibold text-white text-xs flex items-center space-x-1.5">
                      <ExternalLink className={`w-3.5 h-3.5 ${currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? 'text-cyan-400' : 'text-indigo-400'}`} />
                      <span>{currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? '3: Get Neuromancer EPUB' : !activeWork?.defaultEpubUrl ? '3: Bring Your Own EPUB' : '3: Download Scan'}</span>
                    </div>
                    {!activeWork?.defaultEpubUrl ? (
                      <div className="space-y-2">
                        <p className="text-[11px] text-slate-300 leading-normal">
                          No download is offered here: use an EPUB of <em>{activeWork?.title}</em> that you already own, from your usual ebook store or library.
                        </p>
                        <ol className="list-decimal list-inside text-[10px] text-slate-400 space-y-1 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                          <li>Obtain the EPUB from your own source</li>
                          <li>Click <strong className="text-slate-200">&ldquo;1: Load Local File&rdquo;</strong> and select it</li>
                          <li>Units map to {activeWork?.shortTitle} {activeWork?.divisionType}.line automatically — no checksum pin, any edition loads</li>
                        </ol>
                      </div>
                    ) : currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? (
                      <div className="space-y-2">
                        <p className="text-[11px] text-slate-300 leading-normal">
                          Download the EPUB version from bdebooks.com:
                        </p>
                        <ol className="list-decimal list-inside text-[10px] text-slate-400 space-y-1 bg-slate-950/70 p-2.5 rounded-lg border border-slate-800">
                          <li>Click the button below to open the book page</li>
                          <li>Click the green <strong className="text-slate-200">&ldquo;Download EPUB&rdquo;</strong> button</li>
                          <li>Return here and click <strong className="text-cyan-300">&ldquo;1: Load Local File&rdquo;</strong> above</li>
                        </ol>
                        <a
                          href="https://bdebooks.com/en/books/neuromancer-by-william-gibson/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-center w-full py-1.5 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 text-xs font-medium border border-cyan-500/40 transition-all cursor-pointer shadow-sm"
                        >
                          Open bdebooks.com Book Page ↗
                        </a>
                      </div>
                    ) : (
                      <>
                        <p className="text-[11px] text-slate-400">
                          {activeWork?.defaultEpubUrl?.includes('gutenberg.org')
                            ? 'Get the canonical public-domain EPUB from Project Gutenberg, then load the downloaded file:'
                            : currentWorkId === 'ulysses'
                            ? 'Grab the 2.0MB 1922 first edition scan directly from Internet Archive:'
                            : 'Grab the 41.8MB 1939 first edition scan directly from Internet Archive:'}
                        </p>
                        <a
                          href={activeWork?.defaultEpubUrl || (currentWorkId === 'ulysses' ? ULYSSES_EPUB_URL : ARCHIVE_EPUB_URL)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-center w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 transition-all cursor-pointer"
                        >
                          {activeWork?.defaultEpubUrl?.includes('gutenberg.org') ? `Project Gutenberg (${activeWork?.epubFilename})` : `Archive.org Scan (${activeWork?.epubFilename || (currentWorkId === 'ulysses' ? 'ulysses00joyc_1.epub' : 'finneganswake00joycuoft.epub')})`}
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Annotated Lines Preview */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                  Lines on Page {String(currentPage).padStart(3, '0')} with Annotations:
                </h4>
                {hasActiveFilters && (
                  <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono mb-2">
                    <div className="flex items-center space-x-2 text-emerald-400 truncate">
                      <Filter className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">
                        Layer Filter: {totalFilteredCount} of {allPageAnnotations.length} glosses visible
                      </span>
                    </div>
                    <button
                      onClick={clearAllFilters}
                      className="text-[11px] text-emerald-300 hover:underline flex-shrink-0 ml-2 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                )}
                {filteredAnnotations.length > 0 ? (
                  <div className="space-y-2 font-mono text-xs">
                    {filteredAnnotations.map((ann) => (
                      <div
                        key={ann.id}
                        tabIndex={0}
                        onClick={() => setSelectedAnnotationId(ann.id)}
                        onMouseEnter={(e) =>
                          handlePhraseMouseEnter(
                            ann.target_phrase,
                            ann.line_number,
                            [ann],
                            e.currentTarget
                          )
                        }
                        onMouseLeave={handlePhraseMouseLeave}
                        className={`p-3 rounded-xl border transition-all cursor-pointer ${
                          selectedAnnotationId === ann.id
                            ? 'bg-emerald-950/40 border-emerald-500/50 shadow-md'
                            : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between text-slate-400 mb-1">
                          <span className="text-emerald-400 font-bold">
                            Line {String(ann.line_number).padStart(2, '0')} ({String(currentPage).padStart(3, '0')}.{String(ann.line_number).padStart(2, '0')})
                          </span>
                          <span className="text-[10px] text-slate-500">{ann.id}</span>
                        </div>
                        <div className="text-amber-200 font-serif text-sm">
                          &ldquo;{ann.target_phrase}&rdquo;
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic py-4 text-center">
                    {hasActiveFilters
                      ? `No annotations match your active filters on page ${currentPage}.`
                      : `No annotations recorded for page ${currentPage} yet. Be the first to add one!`}
                  </p>
                )}
              </div>
            </div>
          ) : (
            /* EPUB IS LOADED: Render the line segmented text with interactive hover popups */
            <div className="space-y-1.5 font-serif text-sm leading-relaxed select-text">
              {hasActiveFilters && (
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono mb-2">
                  <div className="flex items-center space-x-2 text-emerald-400 truncate">
                    <Filter className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">
                      Active Layer Filter: {totalFilteredCount} of {allPageAnnotations.length} glosses active
                    </span>
                  </div>
                  <button
                    onClick={clearAllFilters}
                    className="text-[11px] text-emerald-300 hover:underline flex-shrink-0 ml-2 cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
              {lines.map((l) => {
                const lineAnns = filteredAnnotations.filter((a) => a.line_number === l.line);
                const hasAnns = lineAnns.length > 0;
                const isSelected = lineAnns.some((a) => a.id === selectedAnnotationId);

                return (
                  <div
                    key={l.line}
                    id={`line-${l.line}`}
                    className={`group flex items-start py-1 px-2 rounded-lg transition-colors ${
                      l.line === activeSpokenLine
                        ? 'bg-indigo-950/70 ring-1 ring-indigo-500/60 shadow-md shadow-indigo-950/50'
                        : isSelected
                        ? 'bg-emerald-950/50 border border-emerald-500/40'
                        : hasAnns
                        ? 'hover:bg-slate-800/60'
                        : 'hover:bg-slate-900'
                    }`}
                  >
                    <span className="font-mono text-[11px] wf-reader-coord w-8 flex-shrink-0 select-none pt-0.5">
                      {String(l.line).padStart(2, '0')}
                    </span>
                    {renderAnnotatedLineText(l, lineAnns)}
                    {isLineBookmarked(currentPage, l.line, currentWorkId) && (
                      <span className="p-0.5 text-amber-400 mr-1 shrink-0 select-none" title="Line is bookmarked in cookie">
                        <Bookmark className="w-3.5 h-3.5 fill-amber-400" />
                      </span>
                    )}
                    <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity ml-1">
                      <button
                        onClick={() => toggleBookmark(currentPage, l.line, `Line ${l.line}`, l.text, currentWorkId)}
                        className={`p-1 rounded transition-colors cursor-pointer ${
                          isLineBookmarked(currentPage, l.line, currentWorkId)
                            ? 'text-amber-400 fill-amber-400 bg-amber-950/40'
                            : 'text-slate-400 hover:text-amber-400 hover:bg-slate-800'
                        }`}
                        title={isLineBookmarked(currentPage, l.line, currentWorkId) ? 'Remove line bookmark' : 'Bookmark this line in cookie'}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isLineBookmarked(currentPage, l.line, currentWorkId) ? 'fill-amber-400' : ''}`} />
                      </button>
                      <button
                        onClick={() => beginCreatingAnnotation(l.line)}
                        className="p-1 rounded text-slate-400 hover:text-emerald-400 hover:bg-slate-800 cursor-pointer"
                        title="Add annotation for this line"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {hasAnns && (
                      <button
                        type="button"
                        onClick={() => setSelectedAnnotationId(lineAnns[0].id)}
                        onMouseEnter={(e) =>
                          handlePhraseMouseEnter(
                            `Line ${l.line}`,
                            l.line,
                            lineAnns,
                            e.currentTarget
                          )
                        }
                        onMouseLeave={handlePhraseMouseLeave}
                        className="ml-2 flex-shrink-0 select-none cursor-pointer"
                        title="Hover to view glosses, click to select"
                      >
                        <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:border-emerald-400 transition-colors">
                          {lineAnns.length} note{lineAnns.length > 1 ? 's' : ''}
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* RIGHT COLUMN: Scholarly Annotations Corpus */}
        <section className="lg:col-span-5 wf-card-surface border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 transition-colors">
          {/* Header Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-xs font-mono">
            <div className="flex items-center space-x-2">
              <Bookmark className="w-4 h-4 text-indigo-400" />
              <span className="font-semibold text-slate-200">
                SCHOLARLY ANNOTATIONS ({totalFilteredCount})
              </span>
            </div>
            <button
              onClick={() => beginCreatingAnnotation(null)}
              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-900/60 transition-colors"
              title="Add a new annotation to page"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Add Gloss</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search page lemmas, glosses, tags..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-28 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 font-sans"
            />
            <div className="absolute right-2 top-1.5 flex items-center space-x-1">
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-slate-500 hover:text-slate-300"
                  title="Clear page search"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
              <button
                type="button"
                onClick={() => openSearch(searchQuery || undefined)}
                className="inline-flex items-center space-x-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-emerald-400 border border-slate-800 hover:border-emerald-500/40 cursor-pointer"
                title={`Search across all ${maxPages} pages and entire text (Ctrl+F)`}
              >
                <span>Global</span>
                <span className="text-[9px] text-slate-500">⌘F</span>
              </button>
            </div>
          </div>

          {/* Layering & Sorting Toolbar */}
          <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2 text-xs">
            {/* Primary Controls: Layer Grouping & Sorting */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {/* Group by Layer */}
              <div className="space-y-1">
                <label className="flex items-center space-x-1.5 text-[11px] font-mono text-slate-400">
                  <Layers className="w-3 h-3 text-indigo-400" />
                  <span>Layer By:</span>
                </label>
                <select
                  value={layerGroupBy}
                  onChange={(e) => setLayerGroupBy(e.target.value as LayerGroupMode)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-sans"
                >
                  <option value="none">Flat (Continuous Order)</option>
                  <option value="register">Analytical Registers (19 Scaffolds)</option>
                  <option value="author">Cited Scholars & Sources</option>
                  <option value="tag">Arbitrary Tags & Categories</option>
                  <option value="line">Line Number Coordinates</option>
                  <option value="contributor">Editorial Contributors</option>
                </select>
              </div>

              {/* Sort by */}
              <div className="space-y-1">
                <label className="flex items-center space-x-1.5 text-[11px] font-mono text-slate-400">
                  <ArrowUpDown className="w-3 h-3 text-emerald-400" />
                  <span>Sort By:</span>
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as AnnotationSortMode)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 font-sans"
                >
                  <option value="line-asc">Line Number (1 → 36)</option>
                  <option value="line-desc">Line Number (36 → 1)</option>
                  <option value="author-asc">Scholar Name (A → Z)</option>
                  <option value="phrase-asc">Target Lemma (A → Z)</option>
                  <option value="tag-count">Tag Density (Richest First)</option>
                </select>
              </div>
            </div>

            {/* Secondary Filter Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 border-t border-slate-800/60">
              {/* Scholar Filter */}
              <div>
                <select
                  value={selectedAuthor}
                  onChange={(e) => setSelectedAuthor(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500 font-sans truncate"
                  title="Filter by Scholar"
                >
                  <option value="all">All Scholars ({availableAuthors.length})</option>
                  {availableAuthors.map((author) => (
                    <option key={author} value={author}>
                      {author}
                    </option>
                  ))}
                </select>
              </div>

              {/* Register Filter */}
              <div>
                <select
                  value={selectedRegister}
                  onChange={(e) => setSelectedRegister(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500 font-sans truncate"
                  title="Filter by Register"
                >
                  <option value="all">All Registers</option>
                  {activeRegisters.map((reg) => (
                    <option key={reg.id} value={reg.id}>
                      {reg.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Arbitrary Tag Filter */}
              <div>
                <select
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-300 focus:outline-none focus:border-emerald-500 font-sans truncate"
                  title="Filter by Arbitrary Tag"
                >
                  <option value="all">All Tags ({availableTags.length})</option>
                  {availableTags.map((t) => (
                    <option key={t.tag} value={t.tag}>
                      #{t.tag} ({t.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Active Filter Chips & Clear Action */}
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1.5 border-t border-slate-800/60">
                <span className="text-[10px] font-mono text-slate-500">Active:</span>
                {selectedAuthor !== 'all' && (
                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                    <span>Scholar: {selectedAuthor}</span>
                    <button
                      onClick={() => setSelectedAuthor('all')}
                      className="hover:text-emerald-100"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                )}
                {selectedRegister !== 'all' && (
                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-500/40">
                    <span>Register: {selectedRegister}</span>
                    <button
                      onClick={() => setSelectedRegister('all')}
                      className="hover:text-indigo-100"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                )}
                {selectedTag !== 'all' && (
                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950/80 text-amber-300 border border-amber-500/40">
                    <span>Tag: #{selectedTag}</span>
                    <button
                      onClick={() => setSelectedTag('all')}
                      className="hover:text-amber-100"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                )}
                {searchQuery.trim() && (
                  <span className="inline-flex items-center space-x-1 text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-700">
                    <span>&ldquo;{searchQuery}&rdquo;</span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="hover:text-slate-100"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="inline-flex items-center space-x-1 text-[10px] font-mono text-slate-400 hover:text-emerald-400 ml-auto cursor-pointer"
                  title="Clear all filters"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  <span>Reset filters</span>
                </button>
              </div>
            )}

            {/* Layer View Summary & Accordion Expand/Collapse Controls */}
            {layerGroupBy !== 'none' && (
              <div className="flex items-center justify-between pt-1 border-t border-slate-800/40 text-[11px] font-mono text-slate-400">
                <span>
                  {annotationLayers.length} Layer{annotationLayers.length === 1 ? '' : 's'} Active
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={expandAllLayers}
                    className="hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    Expand all
                  </button>
                  <span>&bull;</span>
                  <button
                    onClick={collapseAllLayers}
                    className="hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    Collapse all
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* New Annotation Form Modal / Accordion */}
          {(isCreatingInPanel || isCreatingForLine !== null) && (
            <InlineEditor
              pageNumber={currentPage}
              annotation={{
                id: draftAnnotationId,
                line_number: isCreatingForLine || 1,
                target_phrase: '',
                annotation_text: '',
                categories: ['etymological-polyglot'],
                contributors: ['joycean-scholar'],
              }}
              isNew={true}
              onSave={handleSaveAnnotation}
              onCancel={() => {
                setIsCreatingInPanel(false);
                setIsCreatingForLine(null);
              }}
            />
          )}

          {/* Annotations List (Layered or Continuous) */}
          <div className="space-y-4 max-h-[calc(100vh-18rem)] overflow-y-auto pr-1">
            {totalFilteredCount === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs italic space-y-2 border border-dashed border-slate-800 rounded-xl">
                <p>No annotations match your active query/layer on page {currentPage}.</p>
                {hasActiveFilters ? (
                  <button
                    onClick={clearAllFilters}
                    className="text-emerald-400 hover:underline text-xs"
                  >
                    Reset all active filters
                  </button>
                ) : (
                  <button
                    onClick={() => beginCreatingAnnotation(null)}
                    className="text-emerald-400 hover:underline text-xs"
                  >
                    + Add an annotation for this page
                  </button>
                )}
              </div>
            ) : layerGroupBy === 'none' ? (
              /* Flat Continuous List */
              filteredAnnotations.map((ann) => renderAnnotationCard(ann))
            ) : (
              /* Grouped Visual Layers */
              annotationLayers.map((group) => {
                const isCollapsed = Boolean(collapsedLayers[group.id]);
                return (
                  <div
                    key={group.id}
                    className="border border-slate-800/80 rounded-xl bg-slate-950/40 overflow-hidden"
                  >
                    {/* Layer Accordion Header */}
                    <button
                      type="button"
                      onClick={() => toggleLayerCollapse(group.id)}
                      className="w-full flex items-center justify-between p-3 text-left select-none bg-slate-900/60 hover:bg-slate-900/90 transition-colors group focus:outline-none cursor-pointer"
                    >
                      <div className="flex items-center space-x-2.5 min-w-0">
                        {layerGroupBy === 'author' && <GraduationCap className="w-4 h-4 text-emerald-400 flex-shrink-0" />}
                        {layerGroupBy === 'register' && <Sparkles className="w-4 h-4 text-indigo-400 flex-shrink-0" />}
                        {layerGroupBy === 'tag' && <Tag className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                        {layerGroupBy === 'line' && <BookOpen className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />}
                        {layerGroupBy === 'contributor' && <Users className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />}
                        <div className="min-w-0">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold text-slate-200 text-xs truncate group-hover:text-emerald-300 transition-colors">
                              {group.name}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700/60 flex-shrink-0">
                              {group.count}
                            </span>
                          </div>
                          {group.subtitle && (
                            <p className="text-[10px] text-slate-500 truncate">{group.subtitle}</p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 flex-shrink-0 text-slate-500">
                        {isCollapsed ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronUp className="w-4 h-4" />
                        )}
                      </div>
                    </button>

                    {/* Layer Items */}
                    {!isCollapsed && (
                      <div className="p-3 space-y-3 border-t border-slate-800/60">
                        {group.items.map((ann) => renderAnnotationCard(ann))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
      )}

      {/* 4. Fullscreen Zen Reading Mode Overlay */}
      {isFullscreen && (
        <div
          role="region"
          aria-label="Fullscreen Zen Reader"
          className="fixed inset-0 z-50 overflow-y-auto wf-fullscreen-overlay flex flex-col select-text transition-colors"
        >
          {/* Zen Sticky Header */}
          <header className="sticky top-0 z-40 wf-nav-surface backdrop-blur-md border-b border-inherit/40 px-4 sm:px-8 py-3 flex items-center justify-between shadow-md transition-colors">
            {/* Left: Book & Chapter Breadcrumb */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-serif font-bold text-sm sm:text-base leading-tight">
                  {activeWork?.title || (currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? 'Neuromancer' : currentWorkId === 'ulysses' ? 'Ulysses' : 'Finnegans Wake')} &bull;{' '}
                  {currentWorkId !== 'finnegans-wake' && currentWorkId !== 'neuromancer' && currentWorkId !== 'nm'
                    ? bookInfo.chapterTitle
                    : (currentWorkId === 'neuromancer' || currentWorkId === 'nm')
                    ? `Part ${bookInfo.bookRoman}, Chapter ${bookInfo.chapter}`
                    : `Book ${bookInfo.bookRoman}, Chapter ${bookInfo.chapter}`}
                </h1>
                <p className="text-[11px] opacity-70 italic truncate max-w-xs sm:max-w-md">
                  {currentWorkId === 'ulysses' ? (bookInfo.subtitle || '') : (currentWorkId === 'neuromancer' || currentWorkId === 'nm') ? `${bookInfo.chapterTitle}${bookInfo.subtitle ? ' (' + bookInfo.subtitle + ')' : ''}` : bookInfo.chapterTitle}
                </p>
              </div>
            </div>

            {/* Center: Quick Page Navigation & Bookmarks */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="p-1.5 rounded-lg border border-inherit/40 hover:bg-inherit/40 disabled:opacity-30 transition-all cursor-pointer"
                title="Previous Page (← or p)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs px-2.5 py-1 rounded bg-inherit/40 border border-inherit/30">
                Page {currentPage} / {maxPages}
              </span>
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= maxPages}
                className="p-1.5 rounded-lg border border-inherit/40 hover:bg-inherit/40 disabled:opacity-30 transition-all cursor-pointer"
                title="Next Page (→ or n)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Bookmark Toggle in Fullscreen Header */}
              <button
                onClick={() => toggleBookmark(currentPage, undefined, undefined, undefined, currentWorkId)}
                className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                  isPageBookmarked(currentPage, currentWorkId)
                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 shadow-sm'
                    : 'border-inherit/30 hover:bg-inherit/40 opacity-70 hover:opacity-100'
                }`}
                title={
                  isPageBookmarked(currentPage, currentWorkId)
                    ? 'Page is bookmarked in cookie (click to remove)'
                    : 'Bookmark current page in cookie'
                }
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isPageBookmarked(currentPage, currentWorkId) ? 'fill-amber-400 text-amber-400' : ''
                  }`}
                />
                <span className="hidden lg:inline text-[11px] font-mono">
                  {isPageBookmarked(currentPage, currentWorkId) ? 'Bookmarked' : 'Bookmark'}
                </span>
              </button>

              {/* Bookmarks List Button */}
              <button
                onClick={() => setShowBookmarksModal(true)}
                className="inline-flex items-center space-x-1 px-2 py-1 rounded-lg text-xs border border-inherit/30 bg-inherit/40 opacity-70 hover:opacity-100 hover:bg-inherit/60 transition-colors cursor-pointer"
                title="Saved bookmarks stored in cookie"
              >
                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                {bookmarks.length > 0 && (
                  <span className="text-[10px] font-mono px-1 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40">
                    {bookmarks.length}
                  </span>
                )}
              </button>

              {/* EPUB Source Location & Cookie Button */}
              <button
                onClick={() => setEpubModalOpen(true)}
                className={`inline-flex items-center space-x-1 px-2 py-1 rounded-lg text-xs border transition-colors cursor-pointer ${
                  epubLoaded
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 shadow-sm'
                    : 'border-inherit/30 bg-inherit/40 opacity-70 hover:opacity-100 hover:bg-inherit/60'
                }`}
                title={
                  epubLoaded
                    ? `EPUB Active: ${epubFileName} (${savedEpubCookie ? `Saved in cookie: ${savedEpubCookie.location}` : 'No cookie saved'})`
                    : 'Set EPUB Location & Cookie'
                }
              >
                <Link2 className="w-3.5 h-3.5 text-indigo-400" />
                <span className="hidden xl:inline text-[11px] font-mono">
                  {epubLoaded ? 'EPUB' : 'EPUB Location'}
                </span>
                {savedEpubCookie && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" title="Location saved in cookie"></span>
                )}
              </button>
            </div>

            {/* Right: Text Zoom & Controls & Exit Fullscreen */}
            <div className="flex items-center space-x-2">
              {/* Font Size Zoom */}
              <div className="hidden sm:flex items-center space-x-1 border border-inherit/30 rounded-lg p-0.5">
                <button
                  onClick={() => setFullscreenFontSize((prev) => Math.max(14, prev - 2))}
                  className="p-1 rounded hover:bg-inherit/60 transition-colors"
                  title="Decrease font size (-)"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="text-[11px] font-mono px-1 select-none">
                  {fullscreenFontSize}px
                </span>
                <button
                  onClick={() => setFullscreenFontSize((prev) => Math.min(26, prev + 2))}
                  className="p-1 rounded hover:bg-inherit/60 transition-colors"
                  title="Increase font size (+)"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Universal Search in Fullscreen */}
              <button
                onClick={() => openSearch()}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-inherit/40 hover:bg-inherit/40 transition-colors cursor-pointer"
                title={`Universal search across all ${maxPages} pages and text (Ctrl+F or /)`}
              >
                <Search className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Search</span>
              </button>

              {/* Toggle Notes Drawer Button in Fullscreen */}
              <button
                onClick={() => {
                  setFullscreenShowNotes(!fullscreenShowNotes);
                  if (!fullscreenShowNotes) setFullscreenShowFilters(false);
                }}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  fullscreenShowNotes
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                    : 'border-inherit/40 hover:bg-inherit/40'
                }`}
                title="Toggle annotations drawer in fullscreen"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  Notes ({filteredAnnotations.length})
                </span>
              </button>

              {/* Toggle Filters Drawer Button in Fullscreen */}
              <button
                onClick={() => {
                  setFullscreenShowFilters(!fullscreenShowFilters);
                  if (!fullscreenShowFilters) setFullscreenShowNotes(false);
                }}
                className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  fullscreenShowFilters
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-500/50'
                    : hasActiveFilters
                    ? 'bg-amber-950/60 text-amber-300 border-amber-500/50'
                    : 'border-inherit/40 hover:bg-inherit/40'
                }`}
                title="Toggle global layer filters in fullscreen"
              >
                <Filter className="w-3.5 h-3.5" />
                <span>Filters</span>
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-amber-400 ml-0.5 animate-pulse" />
                )}
              </button>

              {/* Exit Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition-all cursor-pointer"
                title="Exit Fullscreen (Esc or F)"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit Fullscreen</span>
              </button>
            </div>
          </header>

          {/* Fullscreen Body Content */}
          <div className="flex-1 flex max-w-7xl w-full mx-auto p-4 sm:p-8 gap-8 items-start">
            {/* Reading Column */}
            <main
              className={`flex-1 transition-all mx-auto ${
                fullscreenShowNotes || fullscreenShowFilters ? 'max-w-3xl' : 'max-w-4xl'
              }`}
            >
              <div className="p-6 sm:p-12 rounded-2xl wf-card-surface border shadow-2xl space-y-6 transition-colors">
                <div className="flex items-center justify-between pb-3 border-b border-inherit/30 text-xs font-mono opacity-80">
                  <span className="font-semibold">
                    CANONICAL TEXT &bull; JOYCE PAGE {String(currentPage).padStart(3, '0')}
                  </span>
                  <span className="hidden sm:inline">
                    Hover words for instant annotation popups
                  </span>
                </div>

                {!epubLoaded ? (
                  /* Notice when EPUB not yet loaded */
                  <div className="space-y-6 py-6">
                    <div className="p-6 rounded-xl border border-inherit/40 bg-inherit/30 space-y-4 text-center max-w-xl mx-auto">
                      <BookOpen className="w-10 h-10 mx-auto text-emerald-400 opacity-90" />
                      <h2 className="text-base font-serif font-bold">
                        {currentWorkId === 'neuromancer' || currentWorkId === 'nm'
                          ? 'Read William Gibson’s Neuromancer in Fullscreen'
                          : currentWorkId !== 'finnegans-wake'
                          ? `Read ${activeWork?.title} in Fullscreen`
                          : 'Read the Original Text in Fullscreen'}
                      </h2>
                      {currentWorkId === 'neuromancer' || currentWorkId === 'nm' ? (
                        <div className="space-y-3 text-left bg-slate-950/80 p-4 rounded-xl border border-cyan-500/30 max-w-lg mx-auto">
                          <p className="text-xs text-slate-300 leading-relaxed">
                            Under U.S. copyright law (© 1984 William Gibson), source book text is never hosted on our servers. To read alongside the 93+ cyberpunk annotations, please load your EPUB locally:
                          </p>
                          <ol className="list-decimal list-inside text-xs text-slate-300 space-y-1.5">
                            <li>
                              Visit the <a href="https://bdebooks.com/en/books/neuromancer-by-william-gibson/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline font-semibold inline-flex items-center gap-0.5"><span>bdebooks.com Neuromancer page</span><ExternalLink className="w-3 h-3 inline" /></a> and click <strong>&ldquo;Download EPUB&rdquo;</strong>.
                            </li>
                            <li>
                              Click <strong>&ldquo;Load Local .epub File&rdquo;</strong> below to select your downloaded <code className="font-mono text-cyan-300">neuromancer.epub</code> (or drag and drop it into this window).
                            </li>
                          </ol>
                        </div>
                      ) : !activeWork?.epubSha256 && currentWorkId !== 'finnegans-wake' && currentWorkId !== 'ulysses' ? (
                        <p className="text-xs leading-relaxed opacity-80">
                          Source book text is never hosted here, and no canonical EPUB or checksum pin is registered for <em>{activeWork?.title}</em>. Select your own EPUB file below (or drag and drop it into this window); its units map to {activeWork?.shortTitle} {activeWork?.divisionType}.line automatically.
                        </p>
                      ) : (
                        <p className="text-xs leading-relaxed opacity-80">
                          {currentWorkId === 'ulysses'
                            ? 'To read James Joyce\'s Ulysses alongside these annotations, please select your local EPUB file (or downloaded scan from Archive.org). Text will appear centered with interactive hover popups.'
                            : 'To protect Joyce\'s copyrighted text under Title 17 U.S.C. § 107, please select your local EPUB file (or downloaded scan from Archive.org). Text will appear centered with interactive hover popups.'}
                        </p>
                      )}
                      {savedEpubCookie && (
                        <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-xs font-mono text-emerald-300 flex items-center justify-between gap-2 text-left">
                          <div className="truncate">
                            <span className="font-semibold">Saved EPUB:</span> {savedEpubCookie.location}
                          </div>
                          {(savedEpubCookie.location.startsWith('http') || savedEpubCookie.location.startsWith('/')) && (
                            <button
                              onClick={() => { loadEpubFromUrl(savedEpubCookie.location, savedEpubCookie.duration, savedEpubCookie.customDays).catch(() => { /* feedback already shown */ }); }}
                              className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-sans font-medium shrink-0 cursor-pointer"
                            >
                              Load Now
                            </button>
                          )}
                        </div>
                      )}
                      <div className="pt-2 flex flex-wrap justify-center gap-3">
                        {(currentWorkId === 'neuromancer' || currentWorkId === 'nm') && (
                          <a
                            href="https://bdebooks.com/en/books/neuromancer-by-william-gibson/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium shadow-md transition-all flex items-center space-x-2 cursor-pointer"
                          >
                            <ExternalLink className="w-4 h-4" />
                            <span>1. Open bdebooks Download Page ↗</span>
                          </a>
                        )}
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium shadow-md transition-all flex items-center space-x-2 cursor-pointer"
                        >
                          <FileUp className="w-4 h-4" />
                          <span>{(currentWorkId === 'neuromancer' || currentWorkId === 'nm') ? '2. Load Local .epub File' : 'Load Local .epub File'}</span>
                        </button>
                        <button
                          onClick={() => setEpubModalOpen(true)}
                          className="px-4 py-2 rounded-xl border border-inherit/40 hover:bg-inherit/40 text-xs font-medium transition-all flex items-center space-x-2 cursor-pointer"
                        >
                          <Link2 className="w-4 h-4 text-indigo-400" />
                          <span>Configure EPUB Location / Cookie</span>
                        </button>
                      </div>
                    </div>

                    {/* Annotated Phrases on this page preview */}
                    <div className="space-y-3 pt-4">
                      {hasActiveFilters && (
                        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono mb-2">
                          <div className="flex items-center space-x-2 text-emerald-400 truncate">
                            <Filter className="w-3 h-3 flex-shrink-0" />
                            <span className="truncate">
                              Layer Filter: {totalFilteredCount} of {allPageAnnotations.length} glosses visible
                            </span>
                          </div>
                          <button
                            onClick={clearAllFilters}
                            className="text-[11px] text-emerald-300 hover:underline flex-shrink-0 ml-2 cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                      )}
                      <h3 className="text-xs font-mono uppercase tracking-wider font-semibold opacity-75">
                        Annotated Phrases on Page {String(currentPage).padStart(3, '0')} (Hover for Popups):
                      </h3>
                      {filteredAnnotations.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {filteredAnnotations.map((ann) => (
                            <div
                              key={ann.id}
                              tabIndex={0}
                              onClick={() => handleSelectAnnotationFromPopup(ann.id)}
                              onMouseEnter={(e) =>
                                handlePhraseMouseEnter(
                                  ann.target_phrase,
                                  ann.line_number,
                                  [ann],
                                  e.currentTarget
                                )
                              }
                              onMouseLeave={handlePhraseMouseLeave}
                              className={`p-3 rounded-xl border transition-all cursor-pointer ${
                                selectedAnnotationId === ann.id
                                  ? 'bg-emerald-950/60 border-emerald-500/50 shadow-md'
                                  : 'border-inherit/30 hover:border-inherit/60'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px] opacity-70 mb-1 font-mono">
                                <span className="text-emerald-400 font-bold">
                                  Line {String(ann.line_number).padStart(2, '0')}
                                </span>
                                <span>{ann.id}</span>
                              </div>
                              <div className="font-serif text-sm">
                                &ldquo;{ann.target_phrase}&rdquo;
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs opacity-60 italic py-4 text-center">
                          {hasActiveFilters
                            ? `No annotations match your active filters on page ${currentPage}.`
                            : `No annotations recorded for page ${currentPage} yet.`}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  /* EPUB IS LOADED: Display text lines in fullscreen */
                  <div
                    className="space-y-2 select-text"
                    style={{
                      fontSize: `${fullscreenFontSize}px`,
                      lineHeight: '1.8',
                    }}
                  >
                    {hasActiveFilters && (
                      <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-xs font-mono mb-3">
                        <div className="flex items-center space-x-2 text-emerald-400 truncate">
                          <Filter className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">
                            Active Layer Filter: {totalFilteredCount} of {allPageAnnotations.length} glosses active
                          </span>
                        </div>
                        <button
                          onClick={clearAllFilters}
                          className="text-[11px] text-emerald-300 hover:underline flex-shrink-0 ml-2 cursor-pointer"
                        >
                          Reset Filter
                        </button>
                      </div>
                    )}
                    {lines.map((l) => {
                      const lineAnns = filteredAnnotations.filter(
                        (a) => a.line_number === l.line
                      );
                      const hasAnns = lineAnns.length > 0;
                      const isSelected = lineAnns.some(
                        (a) => a.id === selectedAnnotationId
                      );

                      return (
                        <div
                          key={l.line}
                          id={`line-${l.line}`}
                          className={`group flex items-start py-1 px-3 rounded-xl transition-colors ${
                            l.line === activeSpokenLine
                              ? 'bg-indigo-950/70 ring-1 ring-indigo-500/60 shadow-md shadow-indigo-950/50'
                              : isSelected
                              ? 'bg-emerald-950/40 border border-emerald-500/40'
                              : hasAnns
                              ? 'hover:bg-inherit/40'
                              : 'hover:bg-inherit/20'
                          }`}
                        >
                          <span
                            className="font-mono text-xs opacity-50 w-10 flex-shrink-0 select-none pt-1"
                            title={`Page ${currentPage}, Line ${l.line}`}
                          >
                            {String(l.line).padStart(2, '0')}
                          </span>
                          {renderAnnotatedLineText(l, lineAnns)}
                          {isLineBookmarked(currentPage, l.line, currentWorkId) && (
                            <span className="p-0.5 text-amber-400 mr-2 shrink-0 select-none pt-1" title="Line is bookmarked in cookie">
                              <Bookmark className="w-3.5 h-3.5 fill-amber-400" />
                            </span>
                          )}
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity ml-1 pt-1">
                            <button
                              onClick={() => toggleBookmark(currentPage, l.line, `Line ${l.line}`, l.text, currentWorkId)}
                              className={`p-1 rounded transition-colors cursor-pointer ${
                                isLineBookmarked(currentPage, l.line, currentWorkId)
                                  ? 'text-amber-400 fill-amber-400 bg-amber-950/50'
                                  : 'opacity-50 hover:opacity-100 hover:text-amber-400'
                              }`}
                              title={isLineBookmarked(currentPage, l.line, currentWorkId) ? 'Remove line bookmark' : 'Bookmark this line in cookie'}
                            >
                              <Bookmark className={`w-3.5 h-3.5 ${isLineBookmarked(currentPage, l.line, currentWorkId) ? 'fill-amber-400' : ''}`} />
                            </button>
                          </div>
                          {hasAnns && (
                            <button
                              type="button"
                              onClick={() => handleSelectAnnotationFromPopup(lineAnns[0].id)}
                              onMouseEnter={(e) =>
                                handlePhraseMouseEnter(
                                  `Line ${l.line}`,
                                  l.line,
                                  lineAnns,
                                  e.currentTarget
                                )
                              }
                              onMouseLeave={handlePhraseMouseLeave}
                              className="ml-3 flex-shrink-0 select-none cursor-pointer pt-1"
                              title="Hover to view glosses, click to inspect"
                            >
                              <span className="inline-flex items-center justify-center px-2 py-0.5 text-[10px] font-mono rounded bg-emerald-950 text-emerald-300 border border-emerald-500/40 hover:border-emerald-400 transition-colors">
                                {lineAnns.length} note{lineAnns.length > 1 ? 's' : ''}
                              </span>
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </main>

            {/* Optional Fullscreen Slide-in Notes Drawer */}
            {fullscreenShowNotes && (
              <aside className="w-96 flex-shrink-0 p-5 rounded-2xl wf-card-surface border shadow-2xl space-y-3 max-h-[calc(100vh-8rem)] overflow-y-auto sticky top-20 animate-in slide-in-from-right-10 duration-200 select-text">
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-inherit/40">
                  <div className="flex items-center space-x-2">
                    <Bookmark className="w-4 h-4 text-emerald-400" />
                    <span className="font-mono font-semibold text-xs">
                      Page Annotations ({totalFilteredCount})
                    </span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => {
                        setFullscreenShowNotes(false);
                        setFullscreenShowFilters(true);
                      }}
                      className="p-1 rounded opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                      title="Open global layer filters"
                    >
                      <Filter className="w-3.5 h-3.5 text-emerald-400" />
                    </button>
                    <button
                      onClick={() => setFullscreenShowNotes(false)}
                      className="p-1 rounded opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                      title="Close notes drawer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Zen Drawer Layer & Sort Toolbar */}
                <div className="p-2 rounded-xl bg-inherit/40 border border-inherit/30 space-y-2 text-xs">
                  <div className="grid grid-cols-2 gap-1.5">
                    {/* Layer By */}
                    <div>
                      <label className="flex items-center space-x-1 text-[10px] font-mono opacity-70 mb-0.5">
                        <Layers className="w-2.5 h-2.5" />
                        <span>Layer By:</span>
                      </label>
                      <select
                        value={layerGroupBy}
                        onChange={(e) => setLayerGroupBy(e.target.value as LayerGroupMode)}
                        className="w-full bg-inherit border border-inherit/40 rounded px-1.5 py-1 text-[11px] focus:outline-none font-sans"
                      >
                        <option value="none">Flat (Continuous)</option>
                        <option value="register">Registers</option>
                        <option value="author">Scholars & Sources</option>
                        <option value="tag">Arbitrary Tags</option>
                        <option value="line">Line Numbers</option>
                        <option value="contributor">Contributors</option>
                      </select>
                    </div>

                    {/* Sort By */}
                    <div>
                      <label className="flex items-center space-x-1 text-[10px] font-mono opacity-70 mb-0.5">
                        <ArrowUpDown className="w-2.5 h-2.5" />
                        <span>Sort By:</span>
                      </label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as AnnotationSortMode)}
                        className="w-full bg-inherit border border-inherit/40 rounded px-1.5 py-1 text-[11px] focus:outline-none font-sans"
                      >
                        <option value="line-asc">Line (1 → 36)</option>
                        <option value="line-desc">Line (36 → 1)</option>
                        <option value="author-asc">Scholar (A → Z)</option>
                        <option value="phrase-asc">Lemma (A → Z)</option>
                        <option value="tag-count">Tag Density</option>
                      </select>
                    </div>
                  </div>

                  {/* Active Filter Indicators in Fullscreen Drawer */}
                  {hasActiveFilters && (
                    <div className="flex items-center justify-between pt-1 border-t border-inherit/20 text-[10px] font-mono">
                      <span className="opacity-75">
                        Filtered ({totalFilteredCount})
                      </span>
                      <button
                        onClick={clearAllFilters}
                        className="text-emerald-400 hover:underline cursor-pointer"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}
                </div>

                {/* Fullscreen Notes List (Flat or Layered) */}
                <div className="space-y-3 text-xs">
                  {totalFilteredCount === 0 ? (
                    <div className="p-6 text-center opacity-60 text-xs italic space-y-2 border border-dashed border-inherit/40 rounded-xl">
                      <p>No annotations match active layer/query.</p>
                      {hasActiveFilters && (
                        <button
                          onClick={clearAllFilters}
                          className="text-emerald-400 hover:underline text-xs cursor-pointer"
                        >
                          Clear filters
                        </button>
                      )}
                    </div>
                  ) : layerGroupBy === 'none' ? (
                    filteredAnnotations.map((ann) => {
                      const isSelected = selectedAnnotationId === ann.id;
                      const author = extractPrimaryAuthor(ann.sources);
                      return (
                        <div
                          key={ann.id}
                          id={`fullscreen-note-${ann.id}`}
                          onClick={() => setSelectedAnnotationId(ann.id)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1.5 ${
                            isSelected
                              ? 'bg-emerald-950/50 border-emerald-500/60'
                              : 'border-inherit/30 hover:border-inherit/60'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono opacity-80 flex-wrap gap-1">
                            <span className="text-emerald-400 font-bold">
                              Line {String(ann.line_number).padStart(2, '0')}
                            </span>
                            <span className="opacity-60">{ann.id}</span>
                            {author && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-inherit/60 border border-inherit/30">
                                {author}
                              </span>
                            )}
                          </div>
                          <p className="font-serif italic font-semibold">
                            &ldquo;{ann.target_phrase}&rdquo;
                          </p>
                          <p className="leading-relaxed opacity-90 text-[11px]">
                            {ann.annotation_text}
                          </p>
                          {/* Categories */}
                          <div className="flex flex-wrap gap-1 pt-0.5">
                            {ann.categories.map((cat) => (
                              <button
                                key={cat}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedTag(selectedTag === cat ? 'all' : cat);
                                }}
                                className={`text-[9px] font-mono px-1.5 py-0.2 rounded border transition-colors ${
                                  selectedTag === cat
                                    ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-semibold'
                                    : 'bg-inherit/60 opacity-80 hover:opacity-100 border-inherit/30'
                                }`}
                              >
                                #{cat}
                              </button>
                            ))}
                          </div>
                          {/* External Portals */}
                          {ann.external_links && ann.external_links.length > 0 && (
                            <div className="flex flex-wrap gap-1 pt-1 border-t border-inherit/20">
                              {ann.external_links.map((link, idx) => (
                                <a
                                  key={idx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="inline-flex items-center space-x-1 text-[9px] px-1.5 py-0.2 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 hover:bg-cyan-900 hover:text-cyan-200 transition-colors"
                                  title={`Open ${link.title}`}
                                >
                                  <span>{link.title}</span>
                                  <ExternalLink className="w-2 h-2 opacity-70" />
                                </a>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    annotationLayers.map((group) => {
                      const isCollapsed = Boolean(collapsedLayers[group.id]);
                      return (
                        <div
                          key={group.id}
                          className="border border-inherit/30 rounded-xl overflow-hidden bg-inherit/20"
                        >
                          {/* Accordion Layer Header */}
                          <button
                            type="button"
                            onClick={() => toggleLayerCollapse(group.id)}
                            className="w-full flex items-center justify-between p-2.5 text-left select-none hover:bg-inherit/40 transition-colors group focus:outline-none cursor-pointer"
                          >
                            <div className="flex items-center space-x-2 min-w-0">
                              <span className="font-semibold text-xs truncate">
                                {group.name}
                              </span>
                              <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono bg-inherit/80 border border-inherit/40 flex-shrink-0">
                                {group.count}
                              </span>
                            </div>
                            <div className="flex items-center opacity-60">
                              {isCollapsed ? (
                                <ChevronDown className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronUp className="w-3.5 h-3.5" />
                              )}
                            </div>
                          </button>

                          {/* Items */}
                          {!isCollapsed && (
                            <div className="p-2 space-y-2 border-t border-inherit/20">
                              {group.items.map((ann) => {
                                const isSelected = selectedAnnotationId === ann.id;
                                const author = extractPrimaryAuthor(ann.sources);
                                return (
                                  <div
                                    key={ann.id}
                                    id={`fullscreen-note-${ann.id}`}
                                    onClick={() => setSelectedAnnotationId(ann.id)}
                                    className={`p-2.5 rounded-lg border transition-all cursor-pointer space-y-1.5 ${
                                      isSelected
                                        ? 'bg-emerald-950/50 border-emerald-500/60'
                                        : 'border-inherit/20 hover:border-inherit/40'
                                    }`}
                                  >
                                    <div className="flex items-center justify-between text-[10px] font-mono opacity-80 flex-wrap gap-1">
                                      <span className="text-emerald-400 font-bold">
                                        Line {String(ann.line_number).padStart(2, '0')}
                                      </span>
                                      {author && (
                                        <span className="opacity-70">{author}</span>
                                      )}
                                    </div>
                                    <p className="font-serif italic font-semibold text-xs">
                                      &ldquo;{ann.target_phrase}&rdquo;
                                    </p>
                                    <p className="leading-relaxed opacity-90 text-[11px]">
                                      {ann.annotation_text}
                                    </p>
                                    <div className="flex flex-wrap gap-1 pt-0.5">
                                      {ann.categories.map((cat) => (
                                        <button
                                          key={cat}
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedTag(selectedTag === cat ? 'all' : cat);
                                          }}
                                          className={`text-[9px] font-mono px-1.5 py-0.2 rounded border transition-colors ${
                                            selectedTag === cat
                                              ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-semibold'
                                              : 'bg-inherit/60 opacity-80 hover:opacity-100 border-inherit/30'
                                          }`}
                                        >
                                          #{cat}
                                        </button>
                                      ))}
                                    </div>
                                    {/* External Portals */}
                                    {ann.external_links && ann.external_links.length > 0 && (
                                      <div className="flex flex-wrap gap-1 pt-1 border-t border-inherit/20">
                                        {ann.external_links.map((link, idx) => (
                                          <a
                                            key={idx}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            onClick={(e) => e.stopPropagation()}
                                            className="inline-flex items-center space-x-1 text-[9px] px-1.5 py-0.2 rounded bg-cyan-950/60 text-cyan-300 border border-cyan-800/40 hover:bg-cyan-900 hover:text-cyan-200 transition-colors"
                                            title={`Open ${link.title}`}
                                          >
                                            <span>{link.title}</span>
                                            <ExternalLink className="w-2 h-2 opacity-70" />
                                          </a>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </aside>
            )}

            {/* Fullscreen Slide-in Global Layer Filters Drawer */}
            {fullscreenShowFilters && (
              <aside className="w-96 flex-shrink-0 p-5 rounded-2xl wf-card-surface border shadow-2xl space-y-4 max-h-[calc(100vh-8rem)] overflow-y-auto sticky top-20 animate-in slide-in-from-right-10 duration-200 select-text">
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-inherit/40">
                  <div className="flex items-center space-x-2">
                    <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
                    <span className="font-mono font-semibold text-xs tracking-wider uppercase">
                      Global Layer Filters
                    </span>
                  </div>
                  <button
                    onClick={() => setFullscreenShowFilters(false)}
                    className="p-1 rounded opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                    title="Close filters"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Status Indicator */}
                <div className="p-2.5 rounded-xl bg-inherit/40 border border-inherit/30 space-y-1 text-xs font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-400 font-semibold">
                      {totalFilteredCount} of {allPageAnnotations.length} glosses visible
                    </span>
                    {hasActiveFilters && (
                      <button
                        onClick={clearAllFilters}
                        className="text-[11px] text-amber-400 hover:underline flex items-center space-x-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>Reset</span>
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] opacity-70 font-sans">
                    Filters immediately limit annotations across text underlines, popups, and the notes drawer.
                  </p>
                </div>

                {/* Search Filter */}
                <div className="space-y-1.5">
                  <label className="flex items-center space-x-1.5 text-xs font-mono opacity-80">
                    <Search className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Search Lemma or Note:</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="e.g. riverrun, Vico, Babel, thunder..."
                      className="w-full bg-inherit border border-inherit/40 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 pr-7 font-sans"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="absolute right-2 top-2 opacity-60 hover:opacity-100 text-xs"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                </div>

                {/* Layer Grouping & Sorting Controls */}
                <div className="grid grid-cols-2 gap-2 pt-1 border-t border-inherit/20">
                  <div>
                    <label className="flex items-center space-x-1 text-[10px] font-mono opacity-80 mb-1">
                      <Layers className="w-3 h-3 text-emerald-400" />
                      <span>Group By:</span>
                    </label>
                    <select
                      value={layerGroupBy}
                      onChange={(e) => setLayerGroupBy(e.target.value as LayerGroupMode)}
                      className="w-full bg-inherit border border-inherit/40 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                    >
                      <option value="none">Continuous (Flat)</option>
                      <option value="register">Registers (19)</option>
                      <option value="author">Scholars & Sources</option>
                      <option value="tag">Arbitrary Tags</option>
                      <option value="line">Line Numbers</option>
                      <option value="contributor">Contributors</option>
                    </select>
                  </div>

                  <div>
                    <label className="flex items-center space-x-1 text-[10px] font-mono opacity-80 mb-1">
                      <ArrowUpDown className="w-3 h-3 text-emerald-400" />
                      <span>Sort Order:</span>
                    </label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as AnnotationSortMode)}
                      className="w-full bg-inherit border border-inherit/40 rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                    >
                      <option value="line-asc">Line (1 → 36)</option>
                      <option value="line-desc">Line (36 → 1)</option>
                      <option value="author-asc">Scholar (A → Z)</option>
                      <option value="phrase-asc">Lemma (A → Z)</option>
                      <option value="tag-count">Tag Density</option>
                    </select>
                  </div>
                </div>

                {/* Scholar & Source Layer Filter */}
                <div className="space-y-1.5 pt-1 border-t border-inherit/20">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-1.5 text-xs font-mono opacity-80">
                      <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Scholar / Source Layer:</span>
                    </label>
                    {selectedAuthor !== 'all' && (
                      <button
                        onClick={() => setSelectedAuthor('all')}
                        className="text-[10px] text-amber-400 hover:underline font-mono"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <select
                    value={selectedAuthor}
                    onChange={(e) => setSelectedAuthor(e.target.value)}
                    className="w-full bg-inherit border border-inherit/40 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                  >
                    <option value="all">All Scholars & Sources ({availableAuthors.length})</option>
                    {availableAuthors.map((auth) => (
                      <option key={auth} value={auth}>
                        {auth}
                      </option>
                    ))}
                  </select>

                  {/* Quick Scholar Pills */}
                  {availableAuthors.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {availableAuthors.slice(0, 8).map((auth) => (
                        <button
                          key={auth}
                          onClick={() =>
                            setSelectedAuthor(selectedAuthor === auth ? 'all' : auth)
                          }
                          className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                            selectedAuthor === auth
                              ? 'bg-emerald-950 text-emerald-300 border-emerald-500/60 font-semibold'
                              : 'bg-inherit/40 border-inherit/30 opacity-70 hover:opacity-100'
                          }`}
                        >
                          {auth}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Analytical Register Layer Filter */}
                <div className="space-y-1.5 pt-1 border-t border-inherit/20">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-1.5 text-xs font-mono opacity-80">
                      <Layers className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Analytical Register:</span>
                    </label>
                    {selectedRegister !== 'all' && (
                      <button
                        onClick={() => setSelectedRegister('all')}
                        className="text-[10px] text-amber-400 hover:underline font-mono"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <select
                    value={selectedRegister}
                    onChange={(e) => setSelectedRegister(e.target.value)}
                    className="w-full bg-inherit border border-inherit/40 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                  >
                    <option value="all">All Analytical Registers</option>
                    {activeRegisters.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Arbitrary Tags Filter */}
                <div className="space-y-1.5 pt-1 border-t border-inherit/20">
                  <div className="flex items-center justify-between">
                    <label className="flex items-center space-x-1.5 text-xs font-mono opacity-80">
                      <Tag className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Arbitrary Tag Layer:</span>
                    </label>
                    {selectedTag !== 'all' && (
                      <button
                        onClick={() => setSelectedTag('all')}
                        className="text-[10px] text-amber-400 hover:underline font-mono"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <select
                    value={selectedTag}
                    onChange={(e) => setSelectedTag(e.target.value)}
                    className="w-full bg-inherit border border-inherit/40 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:border-emerald-500 font-sans"
                  >
                    <option value="all">All Tags ({availableTags.length} tags on page)</option>
                    {availableTags.map((t) => (
                      <option key={t.tag} value={t.tag}>
                        #{t.tag} ({t.count})
                      </option>
                    ))}
                  </select>

                  {/* Quick Tag Pills */}
                  {availableTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1 max-h-24 overflow-y-auto">
                      {availableTags.slice(0, 16).map((t) => (
                        <button
                          key={t.tag}
                          onClick={() =>
                            setSelectedTag(selectedTag === t.tag ? 'all' : t.tag)
                          }
                          className={`text-[9px] font-mono px-1.5 py-0.5 rounded border transition-colors cursor-pointer ${
                            selectedTag === t.tag
                              ? 'bg-amber-950/80 text-amber-300 border-amber-500/60 font-semibold'
                              : 'bg-inherit/40 border-inherit/30 opacity-70 hover:opacity-100'
                          }`}
                        >
                          #{t.tag} ({t.count})
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Action Buttons: Switch to Notes or Reset */}
                <div className="pt-2 border-t border-inherit/30 flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFullscreenShowFilters(false);
                      setFullscreenShowNotes(true);
                    }}
                    className="flex-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>View Notes ({totalFilteredCount})</span>
                  </button>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="px-3 py-2 rounded-xl border border-inherit/40 hover:bg-inherit/40 text-xs font-mono transition-colors cursor-pointer"
                      title="Reset all filters"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </aside>
            )}
          </div>

          {/* Floating Zen Navigation Pill at bottom */}
          <footer className="sticky bottom-4 z-40 flex justify-center pointer-events-none pb-2">
            <div className="pointer-events-auto flex items-center space-x-3 px-5 py-2.5 rounded-full wf-card-surface border shadow-2xl backdrop-blur-lg text-xs">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="flex items-center space-x-1 opacity-70 hover:opacity-100 disabled:opacity-30 transition-opacity"
                title="Previous page (← or p)"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <span className="opacity-30">&bull;</span>
              <span className="font-mono font-medium">
                Page {currentPage} of {maxPages}
              </span>
              <span className="opacity-30">&bull;</span>
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= maxPages}
                className="flex items-center space-x-1 opacity-70 hover:opacity-100 disabled:opacity-30 transition-opacity"
                title="Next page (→ or n)"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
              <span className="opacity-30">&bull;</span>
              <button
                onClick={() => toggleBookmark(currentPage, undefined, undefined, undefined, currentWorkId)}
                className={`flex items-center space-x-1 cursor-pointer transition-colors ${
                  isPageBookmarked(currentPage, currentWorkId)
                    ? 'text-amber-400'
                    : 'opacity-70 hover:opacity-100 hover:text-amber-400'
                }`}
                title={
                  isPageBookmarked(currentPage, currentWorkId)
                    ? 'Page is bookmarked in cookie (click to remove)'
                    : 'Bookmark page in cookie'
                }
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isPageBookmarked(currentPage, currentWorkId) ? 'fill-amber-400 text-amber-400' : ''
                  }`}
                />
                <span className="hidden sm:inline font-mono text-[11px]">
                  {isPageBookmarked(currentPage, currentWorkId) ? 'Bookmarked' : 'Bookmark'}
                </span>
              </button>
              <button
                onClick={() => setShowBookmarksModal(true)}
                className="flex items-center space-x-1 opacity-70 hover:opacity-100 hover:text-emerald-400 transition-colors cursor-pointer"
                title="Saved bookmarks stored in cookie"
              >
                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                {bookmarks.length > 0 && (
                  <span className="font-mono text-[10px]">({bookmarks.length})</span>
                )}
              </button>
              <span className="opacity-30">&bull;</span>
              <button
                onClick={toggleFullscreen}
                className="flex items-center space-x-1 text-emerald-400 hover:underline font-mono cursor-pointer"
                title="Exit Fullscreen (Esc or F)"
              >
                <span>Exit Fullscreen [Esc]</span>
              </button>
            </div>
          </footer>
        </div>
      )}

      {/* 5. Hover Popup for Annotated Phrases & Lines */}
      {hoverPopup && (
        <AnnotationHoverPopup
          data={hoverPopup}
          onClose={() => setHoverPopup(null)}
          onSelectAnnotation={handleSelectAnnotationFromPopup}
          onMouseEnter={handlePopupMouseEnter}
          onMouseLeave={handlePopupMouseLeave}
        />
      )}

      {/* 6. Bookmarks Drawer / Cookie Storage Modal */}
      <BookmarksModal
        currentPage={currentPage}
        currentWorkId={currentWorkId}
        onNavigateToPage={(page, line, workId) => {
          if (workId && workId !== currentWorkId) {
            switchWork(workId);
          }
          goToPage(page);
          if (line) {
            setTimeout(() => {
              const el = document.getElementById(`line-${line}`);
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 180);
          }
        }}
      />

      {/* 7. EPUB Source Location & Cookie Persistence Modal */}
      <EpubSourceModal
        isOpen={epubModalOpen}
        onClose={() => setEpubModalOpen(false)}
        currentLocation={epubLocation}
        isLoaded={epubLoaded}
        loadedFileName={epubFileName}
        loadedSha256={browserEpub.getLoadedSha256()}
        savedCookiePayload={savedEpubCookie}
        onLoadFromUrl={(url, duration, customDays, options) =>
          loadEpubFromUrl(url, duration, customDays, true, undefined, options)
        }
        onSelectLocalFile={(file, duration, customDays, options) =>
          loadEpubFromFile(file, duration, customDays, undefined, options)
        }
        onClearCookie={handleClearEpubCookie}
        workId={currentWorkId}
        work={activeWork}
      />

      {/* 8. Direct Annotation GitHub Pull Request Modal */}
      {prModalAnnotation && (
        <GithubPrModal
          isOpen={Boolean(prModalAnnotation)}
          onClose={() => setPrModalAnnotation(null)}
          pageNumber={currentPage}
          annotation={prModalAnnotation}
          work={activeWork}
          onPrCreated={(prUrl, prNum) => {
            setFeedback({
              type: 'success',
              message: `Pull Request #${prNum} opened on GitHub! View at: ${prUrl}`,
            });
          }}
        />
      )}

      {/* 9. Academic Citation Modal */}
      <CitationModal
        isOpen={showCitationModal}
        onClose={() => setShowCitationModal(false)}
        work={
          activeWork || {
            id: currentWorkId,
            title: 'James Joyce Corpus',
            author: 'James Joyce',
            year: 1939,
            totalPages: 628,
            defaultEpubUrl: '',
            registers: [],
          }
        }
        currentPage={currentPage}
        chapterInfo={bookInfo}
        annotations={allPageAnnotations}
      />

      {/* 10. Keyboard Shortcuts Guide Modal */}
      <KeyboardShortcutsModal
        isOpen={showShortcutsModal}
        onClose={() => setShowShortcutsModal(false)}
      />
    </div>
  );
}

export const WakeReader = UniversalReader;

