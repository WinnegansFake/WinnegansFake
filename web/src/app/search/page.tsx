'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Search,
  BookOpen,
  Filter,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Tag,
  Layers,
  User,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { SearchScope, SearchAnnotationItem } from '@/components/SearchContext';
import {
  getBasePath,
  getBookAndChapterInfo,
  ANALYTICAL_REGISTERS,
  ULYSSES_REGISTERS,
  NEUROMANCER_REGISTERS,
  INFERNO_REGISTERS,
  COUNT_ZERO,
  MONA_LISA_OVERDRIVE,
  COUNT_ZERO_REGISTERS,
  MONA_LISA_OVERDRIVE_REGISTERS,
} from '@/lib/constants';

const ULYSSES_EPISODES = [
  { num: 1, name: '1: Telemachus' },
  { num: 2, name: '2: Nestor' },
  { num: 3, name: '3: Proteus' },
  { num: 4, name: '4: Calypso' },
  { num: 5, name: '5: Lotus Eaters' },
  { num: 6, name: '6: Hades' },
  { num: 7, name: '7: Aeolus' },
  { num: 8, name: '8: Lestrygonians' },
  { num: 9, name: '9: Scylla & Charybdis' },
  { num: 10, name: '10: Wandering Rocks' },
  { num: 11, name: '11: Sirens' },
  { num: 12, name: '12: Cyclops' },
  { num: 13, name: '13: Nausicaa' },
  { num: 14, name: '14: Oxen of the Sun' },
  { num: 15, name: '15: Circe' },
  { num: 16, name: '16: Eumaeus' },
  { num: 17, name: '17: Ithaca' },
  { num: 18, name: '18: Penelope' },
];

const NEUROMANCER_CHAPTERS = [
  { num: 1, name: '1: The Dead Channel' },
  { num: 2, name: '2: Ninsei Alleyways' },
  { num: 3, name: '3: The Sprawl & BAMA' },
  { num: 4, name: '4: Sense/Net Penetration' },
  { num: 5, name: '5: The Flatline ROM' },
  { num: 6, name: '6: Istanbul Intrigue' },
  { num: 7, name: '7: The Holographic Cabaret' },
  { num: 8, name: '8: High Orbit & Freeside' },
  { num: 9, name: '9: The Spindle and Freeside' },
  { num: 10, name: '10: Wintermute Manifests' },
  { num: 11, name: '11: The Turing Police' },
  { num: 12, name: '12: Corto\'s Collapse' },
  { num: 13, name: '13: Infiltration of Straylight' },
  { num: 14, name: '14: Inside the Gothic Maze' },
  { num: 15, name: '15: The Ashpool Chamber' },
  { num: 16, name: '16: The Death of Armitage' },
  { num: 17, name: '17: Entering the Ghost World' },
  { num: 18, name: '18: The Cyberspace Beach' },
  { num: 19, name: '19: The Music of the Spheres' },
  { num: 20, name: '20: Return to the Meat' },
  { num: 21, name: '21: Confronting 3Jane' },
  { num: 22, name: '22: The Chinese Virus Unleashed' },
  { num: 23, name: '23: Fusion & Transcendence' },
  { num: 24, name: '24: Departure and Arrival' },
];

const COUNT_ZERO_CHAPTERS = COUNT_ZERO.divisions.map((d) => ({
  num: Number(d.number),
  name: `${d.number}: ${d.subtitle}`,
}));

const MONA_LISA_OVERDRIVE_CHAPTERS = MONA_LISA_OVERDRIVE.divisions.map((d) => ({
  num: Number(d.number),
  name: `${d.number}: ${d.subtitle}`,
}));

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQ = searchParams?.get('q') || '';
  const initialWork = searchParams?.get('work') || 'all';
  const initialEpisode = searchParams?.get('episode') || 'all';
  const initialScope = (searchParams?.get('scope') as SearchScope) || 'all';
  const initialRegister = searchParams?.get('register') || 'all';

  const [query, setQuery] = useState<string>(initialQ);
  const [workFilter, setWorkFilter] = useState<string>(initialWork);
  const [episodeFilter, setEpisodeFilter] = useState<string>(initialEpisode);
  const [scope, setScope] = useState<SearchScope>(initialScope);
  const [registerFilter, setRegisterFilter] = useState<string>(initialRegister);
  const [items, setItems] = useState<SearchAnnotationItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Sync state when URL params change (adjust during render per React docs,
  // rather than in an effect, to avoid a cascading render).
  const paramsString = searchParams?.toString() ?? '';
  const [prevParamsString, setPrevParamsString] = useState(paramsString);
  if (searchParams && paramsString !== prevParamsString) {
    setPrevParamsString(paramsString);
    const q = searchParams.get('q');
    const w = searchParams.get('work');
    const ep = searchParams.get('episode');
    const s = searchParams.get('scope') as SearchScope;
    const r = searchParams.get('register');
    if (q !== null) setQuery(q);
    if (w) setWorkFilter(w);
    if (ep) setEpisodeFilter(ep);
    if (s) setScope(s);
    if (r) setRegisterFilter(r);
  }

  // Load search index
  useEffect(() => {
    let isMounted = true;
    async function fetchIndex() {
      setLoading(true);
      try {
        const basePath = getBasePath();
        const res = await fetch(`${basePath}/search_index.json`);
        if (res.ok) {
          const data: SearchAnnotationItem[] = await res.json();
          if (isMounted) setItems(data);
        }
      } catch (err) {
        console.error('Failed to load search index:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchIndex();
    return () => {
      isMounted = false;
    };
  }, []);

  // Update URL on filter changes
  const updateUrl = (
    newQuery: string,
    newWork: string,
    newScope: string,
    newReg: string,
    newEp: string
  ) => {
    const params = new URLSearchParams();
    if (newQuery.trim()) params.set('q', newQuery.trim());
    if (newWork !== 'all') params.set('work', newWork);
    if (newScope !== 'all') params.set('scope', newScope);
    if (newReg !== 'all') params.set('register', newReg);
    if (newEp !== 'all') params.set('episode', newEp);
    const qs = params.toString();
    router.replace(qs ? `/search?${qs}` : '/search');
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    updateUrl(val, workFilter, scope, registerFilter, episodeFilter);
  };

  const handleWorkChange = (val: string) => {
    setWorkFilter(val);
    const nextEp = val === 'finnegans-wake' || val === 'finneganswake' ? 'all' : episodeFilter;
    setEpisodeFilter(nextEp);
    updateUrl(query, val, scope, registerFilter, nextEp);
  };

  const handleEpisodeChange = (val: string) => {
    setEpisodeFilter(val);
    const effectiveWork = val !== 'all' && (workFilter === 'finnegans-wake' || workFilter === 'finneganswake') ? 'ulysses' : workFilter;
    if (effectiveWork !== workFilter) setWorkFilter(effectiveWork);
    updateUrl(query, effectiveWork, scope, registerFilter, val);
  };

  const handleScopeChange = (val: SearchScope) => {
    setScope(val);
    updateUrl(query, workFilter, val, registerFilter, episodeFilter);
  };

  const handleRegisterChange = (val: string) => {
    setRegisterFilter(val);
    updateUrl(query, workFilter, scope, val, episodeFilter);
  };

  // Filtered results
  const results = useMemo(() => {
    let filtered = items;

    // 1. Work filter
    if (workFilter !== 'all') {
      const norm = (w?: string) => (w || '').replace(/[-_]/g, '').toLowerCase();
      const target = norm(workFilter);
      filtered = filtered.filter((it) => {
        const itemWork = norm(it.work || 'finneganswake');
        return itemWork === target;
      });
    }

    // 2. Episode / Chapter filter
    if (episodeFilter !== 'all') {
      const epNum = parseInt(episodeFilter, 10);
      filtered = filtered.filter((it) => {
        if (it.episode !== undefined && it.episode !== null) {
          return Number(it.episode) === epNum;
        }
        if (it.chapter !== undefined && it.chapter !== null) {
          return Number(it.chapter) === epNum;
        }
        const normWork = (it.work || '').replace(/[-_]/g, '').toLowerCase();
        if (normWork === 'ulysses') {
          const info = getBookAndChapterInfo(it.page, 'ulysses');
          return info.chapter === epNum;
        }
        if (normWork === 'neuromancer') {
          const info = getBookAndChapterInfo(it.page, 'neuromancer');
          return info.chapter === epNum;
        }
        if (normWork === 'inferno') {
          // page = canto
          return it.page === epNum;
        }
        if (normWork === 'countzero' || normWork === 'monalisaoverdrive') {
          // page = chapter
          return it.page === epNum;
        }
        return false;
      });
    }

    // 3. Register filter
    if (registerFilter !== 'all') {
      filtered = filtered.filter(
        (it) => it.registers && it.registers.includes(registerFilter)
      );
    }

    // 4. Search query filter
    const q = query.trim().toLowerCase();
    if (!q) return filtered;

    return filtered.filter((item) => {
      if (scope === 'lemmas') {
        return (item.lemma || '').toLowerCase().includes(q);
      }
      if (scope === 'glosses') {
        return (item.gloss || '').toLowerCase().includes(q);
      }
      if (scope === 'scholars') {
        return (
          (item.scholars || []).some((s) => s.toLowerCase().includes(q)) ||
          (item.displayAuthor || '').toLowerCase().includes(q)
        );
      }
      if (scope === 'registers') {
        return (item.registers || []).some((r) => r.toLowerCase().includes(q));
      }
      if (scope === 'tags') {
        return (item.tags || []).some((t) => t.toLowerCase().includes(q));
      }

      // Default: 'all'
      return (
        (item.lemma || '').toLowerCase().includes(q) ||
        (item.gloss || '').toLowerCase().includes(q) ||
        (item.displayAuthor || '').toLowerCase().includes(q) ||
        (item.scholars || []).some((s) => s.toLowerCase().includes(q)) ||
        (item.registers || []).some((r) => r.toLowerCase().includes(q)) ||
        (item.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, query, workFilter, episodeFilter, scope, registerFilter]);

  const availableRegisters = useMemo(() => {
    const norm = (w?: string) => (w || '').replace(/[-_]/g, '').toLowerCase();
    const w = norm(workFilter);
    if (w === 'neuromancer' || w === 'nm') return NEUROMANCER_REGISTERS;
    if (w === 'inferno' || w === 'inf') return INFERNO_REGISTERS;
    if (w === 'countzero' || w === 'cz') return COUNT_ZERO_REGISTERS;
    if (w === 'monalisaoverdrive' || w === 'mlo') return MONA_LISA_OVERDRIVE_REGISTERS;
    if (w === 'ulysses' || w === 'u') return ULYSSES_REGISTERS;
    if (w === 'finneganswake' || w === 'finnegans-wake' || w === 'fw') return ANALYTICAL_REGISTERS;
    return [...ANALYTICAL_REGISTERS, ...ULYSSES_REGISTERS, ...NEUROMANCER_REGISTERS, ...INFERNO_REGISTERS, ...COUNT_ZERO_REGISTERS, ...MONA_LISA_OVERDRIVE_REGISTERS];
  }, [workFilter]);

  const scopeTabs: { id: SearchScope; label: string }[] = [
    { id: 'all', label: 'All Fields' },
    { id: 'lemmas', label: 'Phrases / Lemmas' },
    { id: 'glosses', label: 'Annotation Glosses' },
    { id: 'scholars', label: 'Scholars & Sources' },
    { id: 'registers', label: 'Registers' },
    { id: 'tags', label: 'Tags' },
  ];

  const suggestedQueries = [
    { label: 'Thunderclaps', query: 'thunder' },
    { label: 'River Liffey', query: 'liffey' },
    { label: 'Cyberspace', query: 'cyberspace', work: 'neuromancer' },
    { label: 'Leopold Bloom', query: 'bloom', work: 'ulysses' },
    { label: 'Buck Mulligan', query: 'mulligan', work: 'ulysses' },
    { label: 'Wintermute', query: 'wintermute', work: 'neuromancer' },
    { label: 'Abandon Hope', query: 'abandon', work: 'inferno' },
    { label: 'Francesca', query: 'francesca', work: 'inferno' },
    { label: 'Viconian Cycles', query: 'vico' },
    { label: 'Molly Bloom', query: 'penelope', work: 'ulysses' },
    { label: 'Case & Molly', query: 'molly', work: 'neuromancer' },
    { label: 'Shem & Shaun', query: 'shaun' },
    { label: 'Ono-Sendai', query: 'ono-sendai', work: 'neuromancer' },
    { label: 'Black Clinics', query: 'black clinics', work: 'neuromancer' },
    { label: 'Legba', query: 'legba', work: 'count-zero' },
    { label: 'The Boxmaker', query: 'boxmaker', work: 'count-zero' },
    { label: 'The Aleph', query: 'aleph', work: 'mona-lisa-overdrive' },
    { label: 'Simstim', query: 'simstim', work: 'mona-lisa-overdrive' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Full Corpus Universal Search</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-100">
          Search Scholarly Annotations
        </h1>
        <p className="text-sm text-slate-400">
          Query glosses, multilingual lemmata, Homeric parallels, and cyberpunk registers across Finnegans Wake, Ulysses, Neuromancer, Count Zero, Mona Lisa Overdrive, and Dante&apos;s Inferno.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        <div className="relative flex items-center">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search keywords, phrases, scholars, or coordinates (e.g. 003.15)..."
            className="w-full bg-slate-950/80 border border-slate-700/80 rounded-xl pl-12 pr-10 py-3 text-sm sm:text-base text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all font-sans"
            autoFocus
          />
          {query && (
            <button
              onClick={() => handleQueryChange('')}
              className="absolute right-3 p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all cursor-pointer"
              title="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filters Grid */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80 text-xs">
          {/* Work Filter */}
          <div className="flex items-center space-x-1.5">
            <BookOpen className="w-4 h-4 text-slate-400" />
            <span className="text-slate-400 font-medium">Work:</span>
            <div className="inline-flex rounded-lg bg-slate-950 p-0.5 border border-slate-800">
              <button
                onClick={() => handleWorkChange('all')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'all'
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All Works
              </button>
              <button
                onClick={() => handleWorkChange('finnegans-wake')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'finnegans-wake' || workFilter === 'finneganswake'
                    ? 'bg-emerald-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Finnegans Wake
              </button>
              <button
                onClick={() => handleWorkChange('ulysses')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'ulysses'
                    ? 'bg-indigo-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Ulysses
              </button>
              <button
                onClick={() => handleWorkChange('neuromancer')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'neuromancer'
                    ? 'bg-cyan-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Neuromancer
              </button>
              <button
                onClick={() => handleWorkChange('inferno')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'inferno'
                    ? 'bg-red-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Inferno
              </button>
              <button
                onClick={() => handleWorkChange('count-zero')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'count-zero'
                    ? 'bg-fuchsia-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Count Zero
              </button>
              <button
                onClick={() => handleWorkChange('mona-lisa-overdrive')}
                className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                  workFilter === 'mona-lisa-overdrive'
                    ? 'bg-violet-600 text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Mona Lisa Overdrive
              </button>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            {/* Division Filter: Chapter for Neuromancer, Episode for Ulysses */}
            {workFilter === 'neuromancer' && (
              <div className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 font-medium">Chapter:</span>
                <select
                  value={episodeFilter}
                  onChange={(e) => handleEpisodeChange(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer"
                >
                  <option value="all">All Chapters (1–24)</option>
                  {NEUROMANCER_CHAPTERS.map((ch) => (
                    <option key={ch.num} value={String(ch.num)}>
                      {ch.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {workFilter === 'inferno' && (
              <div className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 font-medium">Canto:</span>
                <select
                  value={episodeFilter}
                  onChange={(e) => handleEpisodeChange(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-red-500 cursor-pointer"
                >
                  <option value="all">All Cantos (1–34)</option>
                  {Array.from({ length: 34 }, (_, i) => i + 1).map((n) => (
                    <option key={n} value={String(n)}>
                      Canto {n}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(workFilter === 'count-zero' || workFilter === 'mona-lisa-overdrive') && (
              <div className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 font-medium">Chapter:</span>
                <select
                  value={episodeFilter}
                  onChange={(e) => handleEpisodeChange(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-fuchsia-500 cursor-pointer"
                >
                  <option value="all">
                    {workFilter === 'count-zero' ? 'All Chapters (1–36)' : 'All Chapters (1–45)'}
                  </option>
                  {(workFilter === 'count-zero' ? COUNT_ZERO_CHAPTERS : MONA_LISA_OVERDRIVE_CHAPTERS).map((ch) => (
                    <option key={ch.num} value={String(ch.num)}>
                      {ch.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(workFilter === 'ulysses' || workFilter === 'all') && (
              <div className="flex items-center space-x-1.5">
                <Layers className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400 font-medium">{workFilter === 'all' ? 'Ulysses Ep:' : 'Episode:'}</span>
                <select
                  value={episodeFilter}
                  onChange={(e) => handleEpisodeChange(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
                >
                  <option value="all">All Episodes (1–18)</option>
                  {ULYSSES_EPISODES.map((ep) => (
                    <option key={ep.num} value={String(ep.num)}>
                      {ep.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Register Filter */}
            <div className="flex items-center space-x-1.5">
              <Filter className="w-4 h-4 text-slate-400" />
              <span className="text-slate-400 font-medium">Register:</span>
              <select
                value={registerFilter}
                onChange={(e) => handleRegisterChange(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">All Registers ({availableRegisters.length})</option>
                {availableRegisters.map((reg) => (
                  <option key={reg.id} value={reg.id}>
                    {reg.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Scope Tabs */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {scopeTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleScopeChange(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                scope === tab.id
                  ? 'bg-slate-800 text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'bg-slate-950/60 text-slate-400 hover:text-slate-200 border border-slate-800/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Suggested Search Prompts (if empty query) */}
      {!query && (
        <div className="space-y-3">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Suggested Discoveries
          </h2>
          <div className="flex flex-wrap gap-2">
            {suggestedQueries.map((sug, i) => (
              <button
                key={i}
                onClick={() => {
                  if (sug.work) setWorkFilter(sug.work);
                  handleQueryChange(sug.query);
                }}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 text-xs text-slate-300 hover:text-emerald-300 transition-all cursor-pointer shadow-sm"
              >
                <span>{sug.label}</span>
                <span className="text-[10px] text-slate-500 font-mono">&quot;{sug.query}&quot;</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results Header & Counter */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1 border-b border-slate-800/80 pb-2">
        <div>
          {loading ? (
            <span>Loading annotation corpus...</span>
          ) : (
            <span>
              Showing <strong className="text-slate-200">{results.length}</strong> matching{' '}
              {results.length === 1 ? 'annotation' : 'annotations'}
              {query && (
                <>
                  {' '}for &quot;<span className="text-emerald-400">{query}</span>&quot;
                </>
              )}
            </span>
          )}
        </div>
        {(query || workFilter !== 'all' || episodeFilter !== 'all' || registerFilter !== 'all' || scope !== 'all') && (
          <button
            onClick={() => {
              setQuery('');
              setWorkFilter('all');
              setEpisodeFilter('all');
              setScope('all');
              setRegisterFilter('all');
              router.replace('/search');
            }}
            className="text-xs text-slate-400 hover:text-amber-400 underline cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Results List */}
      {loading ? (
        <div className="py-16 text-center text-slate-500 text-sm animate-pulse space-y-2">
          <div className="w-8 h-8 mx-auto border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p>Searching index across annotation corpus...</p>
        </div>
      ) : results.length === 0 ? (
        <div className="py-16 text-center space-y-3 bg-slate-900/30 rounded-2xl border border-slate-800/60 p-8">
          <p className="text-base text-slate-300 font-medium">No annotations found</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Try broadening your search terms, selecting &quot;All Works&quot;, or searching for a specific page coordinate like 003.01.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {results.map((item) => {
            const norm = (w?: string) => (w || '').replace(/[-_]/g, '').toLowerCase();
            const itWork = norm(item.work || 'finneganswake');
            let workSlug = 'finnegans-wake';
            let workBadgeColor = 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40';
            let workLabel = 'Finnegans Wake';
            let coordPrefix = 'FW';

            if (itWork === 'neuromancer' || itWork === 'nm') {
              workSlug = 'neuromancer';
              workBadgeColor = 'bg-cyan-950/60 text-cyan-300 border-cyan-500/40';
              workLabel = 'Neuromancer';
              coordPrefix = 'NM';
            } else if (itWork === 'ulysses' || itWork === 'u') {
              workSlug = 'ulysses';
              workBadgeColor = 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40';
              workLabel = 'Ulysses';
              coordPrefix = 'U';
            } else if (itWork === 'inferno') {
              workSlug = 'inferno';
              workBadgeColor = 'bg-red-950/60 text-red-300 border-red-500/40';
              workLabel = "Dante's Inferno";
              coordPrefix = 'Inf.';
            } else if (itWork === 'countzero') {
              workSlug = 'count-zero';
              workBadgeColor = 'bg-fuchsia-950/60 text-fuchsia-300 border-fuchsia-500/40';
              workLabel = 'Count Zero';
              coordPrefix = 'CZ';
            } else if (itWork === 'monalisaoverdrive') {
              workSlug = 'mona-lisa-overdrive';
              workBadgeColor = 'bg-violet-950/60 text-violet-300 border-violet-500/40';
              workLabel = 'Mona Lisa Overdrive';
              coordPrefix = 'MLO';
            }

            const padP = String(item.page).padStart(3, '0');
            const padL = String(item.line).padStart(2, '0');
            const coord = `${coordPrefix} ${padP}.${padL}`;

            const bookInfo = getBookAndChapterInfo(item.page, workSlug);
            const isFW = itWork === 'finneganswake' || itWork === 'fw';
            const isNM = itWork === 'neuromancer' || itWork === 'nm';

            return (
              <div
                key={item.id}
                className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-2.5">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${workBadgeColor}`}>
                        {workLabel}
                      </span>
                      <span className="font-mono text-xs font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                        {coord}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 italic">
                      {isFW
                        ? `Book ${bookInfo.bookRoman}, Ch. ${bookInfo.chapter}`
                        : isNM
                        ? `Part ${bookInfo.bookRoman}, Ch. ${bookInfo.chapter}`
                        : item.episode
                        ? `Episode ${item.episode}: ${bookInfo.chapterTitle}`
                        : bookInfo.chapterTitle}
                    </span>
                  </div>

                  {/* Lemma / Target Phrase */}
                  <div className="font-serif font-semibold text-base text-slate-100 group-hover:text-emerald-300 transition-colors">
                    &quot;{item.lemma}&quot;
                  </div>

                  {/* Annotation Gloss Text */}
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-4">
                    {item.gloss}
                  </p>

                  {/* External Portals & Links if available */}
                  {item.externalLinks && item.externalLinks.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Portals:</span>
                      {item.externalLinks.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-medium bg-indigo-950/70 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-900/90 transition-colors cursor-pointer"
                          title={link.url}
                        >
                          <span>{link.title}</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-70" />
                        </a>
                      ))}
                    </div>
                  )}

                  {/* Registers & Tags */}
                  {item.registers && item.registers.length > 0 && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.registers.map((reg) => (
                        <span
                          key={reg}
                          className="px-2 py-0.5 rounded-full text-[10px] bg-slate-950 text-slate-400 border border-slate-800"
                        >
                          #{reg}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Footer: Scholar & Jump Link */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-1.5 text-slate-400 text-[11px] truncate max-w-[200px]">
                    <User className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="truncate">{item.displayAuthor || 'Open Wake Scholar'}</span>
                  </div>

                  <Link
                    href={`/reader?work=${workSlug}&page=${item.page}`}
                    className="inline-flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 font-medium transition-colors cursor-pointer"
                  >
                    <span>Read on Page {item.page}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <main className="flex-1 flex flex-col bg-slate-950 text-slate-100">
      <Suspense
        fallback={
          <div className="py-20 text-center text-slate-400 text-sm">
            Initializing Universal Search...
          </div>
        }
      >
        <SearchPageContent />
      </Suspense>
    </main>
  );
}
