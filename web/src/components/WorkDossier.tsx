'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ChevronRight,
  Layers,
  Library,
  ListOrdered,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export interface WorkDossierData {
  id: string;
  title: string;
  author: string;
  year: number;
  shortTitle: string;
  totalUnits: number;
  unitType: string;
  totalAnnotations: number;
  verbatim: number;
  anchors: number;
  description: string;
  indexing: string;
  rights: string;
  art: string;
  notes: string;
  epub: { filename: string; sha256: string; size: number; url: string } | null;
  registers: Array<{ id: string; name: string; description: string; count: number }>;
  units: Array<{ n: number; title: string }>;
  series?: {
    title: string;
    position: number;
    total: number;
    previous?: { id: string; title: string };
    next?: { id: string; title: string };
  };
}

type DossierTab = 'threads' | 'registers' | 'units' | 'indexing';

/**
 * Tabbed work dossier (v5.0.0 pattern, mirroring the Count Zero /
 * Inferno dossiers): threads, analytical registers, unit list and
 * indexing/rights/EPUB notes, with series prev/next navigation.
 */
export function WorkDossier({ work }: { work: WorkDossierData }) {
  const [activeTab, setActiveTab] = useState<DossierTab>('threads');
  const tabs: Array<{ id: DossierTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'threads', label: 'Threads', icon: Layers },
    { id: 'registers', label: 'Analytical Registers', icon: Sparkles },
    { id: 'units', label: `${work.totalUnits} ${work.unitType} units`, icon: ListOrdered },
    { id: 'indexing', label: 'Indexing & EPUB', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2 text-slate-400">
            <Link href="/" className="hover:text-emerald-400 transition-colors">WinnegansFake</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/library" className="hover:text-emerald-400 transition-colors">Works Library</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link href="/schemas" className="hover:text-emerald-400 transition-colors">Schemata</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <span className="text-amber-400 font-medium">{work.title} Dossier</span>
          </div>
          <Link href={`/reader?work=${work.id}&page=1`} className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 border border-amber-500/40 font-mono text-[11px] transition-colors">
            <BookOpen className="w-3.5 h-3.5" /><span>Launch Reader &rarr;</span>
          </Link>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{work.shortTitle} &bull; {work.unitType}.line INDEXING &bull; CORPUS DOSSIER</span>
            </div>
            <h1 className="font-serif font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white">
              {work.author}&apos;s <span className="italic text-amber-300">{work.title}</span> ({work.year})
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{work.description}</p>
            {work.series && (
              <p className="text-xs font-mono text-slate-400">
                {work.series.title} &bull; volume {work.series.position} of {work.series.total}
                {work.series.previous && (
                  <> &bull; <Link href={`/schemas/${work.series.previous.id}`} className="text-amber-300 hover:underline">&larr; {work.series.previous.title}</Link></>
                )}
                {work.series.next && (
                  <> &bull; <Link href={`/schemas/${work.series.next.id}`} className="text-amber-300 hover:underline">{work.series.next.title} &rarr;</Link></>
                )}
              </p>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center font-mono pt-2">
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{work.totalUnits}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">{work.unitType} units</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{work.totalAnnotations}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Annotations</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{work.verbatim}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Verbatim anchors</div></div>
              <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800"><div className="text-amber-400 text-xl font-bold">{work.registers.length}</div><div className="text-[10px] text-slate-400 uppercase tracking-wider">Registers</div></div>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/${work.id}-hero.jpg`} alt={`Dossier artwork for ${work.title}`} className="w-full h-56 lg:h-64 object-cover object-center" />
            </div>
            <p className="mt-2 text-[11px] text-slate-500 text-center">{work.art}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 pb-3" role="tablist" aria-label={`${work.title} dossier sections`}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'border border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {activeTab === 'threads' && (
          <section className="space-y-4">
            <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><Layers className="w-5 h-5 text-amber-400" /><span>Threads through {work.title}</span></h2>
            <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
              Every annotation is filed under one of {work.registers.length} analytical registers, so each
              register is a thread that can be followed across all {work.totalUnits} {work.unitType} units —
              or searched across the whole 45-work corpus from the universal search.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {work.registers.map((reg) => (
                <Link
                  key={reg.id}
                  href={`/search?work=${work.id}&register=${reg.id}`}
                  className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all group space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-base text-white group-hover:text-amber-300 transition-colors">{reg.name}</h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 shrink-0">{reg.count} glosses</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{reg.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'registers' && (
          <section className="space-y-4">
            <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><Sparkles className="w-5 h-5 text-amber-400" /><span>Analytical Registers</span></h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {work.registers.map((reg) => (
                <div key={reg.id} className="p-5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                  <h3 className="font-serif font-bold text-base text-white">{reg.name}</h3>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500">{reg.id} &bull; {reg.count} annotations</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{reg.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'units' && (
          <section className="space-y-4">
            <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><ListOrdered className="w-5 h-5 text-amber-400" /><span>The {work.totalUnits} {work.unitType} units</span></h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {work.units.map((u) => (
                <Link key={u.n} href={`/reader?work=${work.id}&page=${u.n}`} className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/50 transition-all group">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif font-bold text-sm text-white group-hover:text-amber-300 transition-colors">{u.title}</h3>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 shrink-0">{String(u.n).padStart(3, '0')}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">{work.unitType} {u.n} &bull; cite as <code className="text-amber-300 font-mono">{String(u.n).padStart(3, '0')}.LL</code></p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'indexing' && (
          <section className="space-y-4 max-w-4xl">
            <h2 className="font-serif font-bold text-2xl text-white flex items-center space-x-2"><ShieldCheck className="w-5 h-5 text-amber-400" /><span>Indexing, Rights &amp; EPUB</span></h2>
            <p className="text-sm text-slate-300 leading-relaxed">{work.indexing}</p>
            <p className="text-sm text-slate-300 leading-relaxed">{work.rights}</p>
            {work.epub ? (
              <p className="text-sm text-slate-300 leading-relaxed">
                Canonical EPUB: <code className="text-amber-300 font-mono">{work.epub.filename}</code> (SHA-256 pin{' '}
                <code className="text-amber-300 font-mono break-all">{work.epub.sha256}</code>, {work.epub.size.toLocaleString()} bytes) from{' '}
                <a href={work.epub.url} target="_blank" rel="noopener noreferrer" className="text-amber-300 underline underline-offset-2">Project Gutenberg</a>.
                Download it, then load the file in the reader; its checksum is verified against the pin (Gutenberg regenerates EPUBs occasionally, so a fresh download may mismatch until the pin is refreshed).
              </p>
            ) : (
              <p className="text-sm text-slate-300 leading-relaxed">
                Bring your own EPUB: no canonical edition and no checksum pin are registered for this in-copyright work, so a legally obtained DRM-free EPUB you already own loads locally in your browser — never uploaded — and is never hash-refused. Units are mapped by heading/sequence as described above.
              </p>
            )}
            <p className="text-xs text-slate-400 leading-relaxed">{work.notes}</p>
            <p className="text-xs text-slate-500">Hero art credit: {work.art} Annotations are original glosses distributed under CC BY-SA 4.0; no book text beyond short anchor phrases is reproduced.</p>
          </section>
        )}

        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <Link href="/library" className="inline-flex items-center space-x-2 text-sm text-slate-400 hover:text-slate-200 transition-colors"><Library className="w-4 h-4" /><span>Back to the Works Library</span></Link>
          <div className="flex items-center gap-2">
            {work.series?.previous && (
              <Link href={`/reader?work=${work.series.previous.id}&page=1`} className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-700 hover:border-amber-500/50 text-slate-300 text-sm transition-all">&larr; {work.series.previous.title}</Link>
            )}
            <Link href={`/reader?work=${work.id}&page=1`} className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-medium text-sm transition-all"><BookOpen className="w-4 h-4" /><span>Open in the Reader</span></Link>
            {work.series?.next && (
              <Link href={`/reader?work=${work.series.next.id}&page=1`} className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl border border-slate-700 hover:border-amber-500/50 text-slate-300 text-sm transition-all">{work.series.next.title} &rarr;</Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
