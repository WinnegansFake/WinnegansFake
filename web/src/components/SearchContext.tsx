'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getBasePath } from '@/lib/constants';

export type SearchScope =
  | 'all'
  | 'text'
  | 'lemmas'
  | 'glosses'
  | 'scholars'
  | 'tags'
  | 'registers';

export interface SearchAnnotationItem {
  id: string;
  work?: string;
  page: number;
  line: number;
  episode?: number | string;
  part?: number | string;
  chapter?: number | string;
  book?: number | string;
  lemma: string;
  quote?: string;
  gloss: string;
  registers: string[];
  tags: string[];
  scholars: string[];
  displayAuthor?: string;
  hasExternalLinks?: boolean;
  externalLinks?: { title: string; url: string; source?: string }[];
}

interface SearchContextType {
  isSearchOpen: boolean;
  searchScope: SearchScope;
  setSearchScope: (scope: SearchScope) => void;
  activeWorkId: string;
  setActiveWorkId: (workId: string) => void;
  openSearch: (initialQuery?: string, initialScope?: SearchScope, workId?: string) => void;
  closeSearch: () => void;
  toggleSearch: () => void;
  searchIndex: SearchAnnotationItem[];
  isLoadingIndex: boolean;
  indexError: string | null;
  loadSearchIndex: () => Promise<void>;
  initialSearchQuery: string;
  navigateHandler: ((page: number, line?: number, workId?: string) => void) | null;
  registerNavigateHandler: (handler: ((page: number, line?: number, workId?: string) => void) | null) => void;
  epubModalHandler: (() => void) | null;
  registerEpubModalHandler: (handler: (() => void) | null) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({ children }: { children: React.ReactNode }) {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [searchScope, setSearchScope] = useState<SearchScope>('all');
  const [activeWorkId, setActiveWorkId] = useState<string>('finnegans-wake');
  const [initialSearchQuery, setInitialSearchQuery] = useState<string>('');
  const [searchIndex, setSearchIndex] = useState<SearchAnnotationItem[]>([]);
  const [isLoadingIndex, setIsLoadingIndex] = useState<boolean>(false);
  // Set when the search index fails to load, so a missing index is a visible
  // error instead of silently empty search results (e.g. a clean deploy
  // that shipped without web/public/search_index.json).
  const [indexError, setIndexError] = useState<string | null>(null);
  const [indexLoaded, setIndexLoaded] = useState<boolean>(false);
  const [navigateHandler, setNavigateHandler] = useState<((page: number, line?: number, workId?: string) => void) | null>(null);
  const [epubModalHandler, setEpubModalHandler] = useState<(() => void) | null>(null);

  const registerNavigateHandler = useCallback((handler: ((page: number, line?: number, workId?: string) => void) | null) => {
    setNavigateHandler(() => handler);
  }, []);

  const registerEpubModalHandler = useCallback((handler: (() => void) | null) => {
    setEpubModalHandler(() => handler);
  }, []);

  const loadSearchIndex = useCallback(async () => {
    if (indexLoaded || isLoadingIndex) return;
    setIsLoadingIndex(true);
    try {
      const basePath = getBasePath();
      const res = await fetch(`${basePath}/search_index.json`);
      if (res.ok) {
        const data = await res.json();
        setSearchIndex(data);
        setIndexError(null);
        setIndexLoaded(true);
      } else {
        const message = `Search index failed to load: ${basePath}/search_index.json returned HTTP ${res.status}`;
        console.error(message);
        setIndexError(message);
      }
    } catch (err) {
      const message = `Could not load search index: ${err instanceof Error ? err.message : String(err)}`;
      console.error(message, err);
      setIndexError(message);
    } finally {
      setIsLoadingIndex(false);
    }
  }, [indexLoaded, isLoadingIndex]);

  const openSearch = useCallback((initialQuery?: string, initialScope?: SearchScope, workId?: string) => {
    if (initialQuery !== undefined) {
      setInitialSearchQuery(initialQuery);
    }
    if (initialScope !== undefined) {
      setSearchScope(initialScope);
    }
    if (workId) {
      setActiveWorkId(workId);
    }
    setIsSearchOpen(true);
    // Ensure index is loaded
    loadSearchIndex();
  }, [loadSearchIndex]);

  const closeSearch = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  const toggleSearch = useCallback(() => {
    if (isSearchOpen) {
      closeSearch();
    } else {
      openSearch();
    }
  }, [isSearchOpen, closeSearch, openSearch]);

  // Global keyboard shortcuts: Ctrl+F, Cmd+F, and '/'
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 1. Ctrl+F or Cmd+F
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        openSearch();
        return;
      }

      // 2. '/' key when not in an editable element
      if (e.key === '/' && !isSearchOpen) {
        const target = e.target as HTMLElement | null;
        if (!target) return;
        const tagName = target.tagName;
        const isEditable =
          tagName === 'INPUT' ||
          tagName === 'TEXTAREA' ||
          tagName === 'SELECT' ||
          target.isContentEditable;

        if (!isEditable) {
          e.preventDefault();
          openSearch();
        }
      }

      // 3. Escape key to close
      if (e.key === 'Escape' && isSearchOpen) {
        e.preventDefault();
        closeSearch();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, openSearch, closeSearch]);

  return (
    <SearchContext.Provider
      value={{
        isSearchOpen,
        searchScope,
        setSearchScope,
        activeWorkId,
        setActiveWorkId,
        openSearch,
        closeSearch,
        toggleSearch,
        searchIndex,
        isLoadingIndex,
        indexError,
        loadSearchIndex,
        initialSearchQuery,
        navigateHandler,
        registerNavigateHandler,
        epubModalHandler,
        registerEpubModalHandler,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch(): SearchContextType {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
}
