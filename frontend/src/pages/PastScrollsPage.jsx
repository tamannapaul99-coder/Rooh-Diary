import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import EntryDetailModal, { formatEntryDate } from '../components/EntryDetailModal';
import SeoHead from '../components/SeoHead';

const FILTER_OPTIONS = ['all', 'Quiet', 'Fragile', 'Grateful', 'Heavy', 'Yearning', 'Reflective', 'Bookmarked'];

export default function PastScrollsPage() {
  const { showToast } = useAuth();
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [activeEntry, setActiveEntry] = useState(null);

  const loadScrolls = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter === 'Bookmarked') {
        params.bookmarked = 'true';
      } else if (filter !== 'all') {
        params.mood = filter;
      }
      if (search.trim()) {
        params.search = search.trim();
      }
      const { data } = await api.get('/entries', { params });
      setEntries(data.entries || []);
    } catch {
      showToast('Could not load past scrolls.', 'error');
    } finally {
      setLoading(false);
    }
  }, [filter, search, showToast]);

  useEffect(() => {
    const timer = setTimeout(loadScrolls, 200);
    return () => clearTimeout(timer);
  }, [loadScrolls]);

  const handleToggleBookmark = async (entryId, e) => {
    if (e) e.stopPropagation();
    try {
      const { data } = await api.patch(`/entries/${entryId}/bookmark`);
      setEntries((prev) => prev.map((item) => (item._id === entryId ? data.entry : item)));
      if (activeEntry?._id === entryId) setActiveEntry(data.entry);
      showToast(data.entry.isBookmarked ? 'Page saved.' : 'Bookmark removed.', 'bookmark');
    } catch {
      showToast('Could not update bookmark.', 'error');
    }
  };

  const handleDeleteEntry = async (entryId) => {
    try {
      await api.delete(`/entries/${entryId}`);
      setActiveEntry(null);
      setEntries((prev) => prev.filter((item) => item._id !== entryId));
      showToast('Reflection dissolved into ash and released.', 'mode_heat');
    } catch {
      showToast('Could not dissolve page.', 'error');
    }
  };

  return (
    <>
      <SeoHead
        title="Past Scrolls | Rooh Diary"
        description="Private journal archive."
        path="/scrolls"
        noindex
      />
      <div className="flex flex-col w-full max-w-2xl mx-auto px-margin pb-10 space-y-space-lg">
      <div className="flex items-center justify-between pt-2">
        <Link
          to="/journal"
          className="flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors py-1"
        >
          <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          <span className="font-label-md text-label-md">Sanctuary</span>
        </Link>
        <span className="font-label-sm text-label-sm text-tertiary">
          {entries.length} {entries.length === 1 ? 'scroll' : 'scrolls'}
        </span>
      </div>

      <div>
        <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">
          Past Scrolls
        </h1>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
          Every private reflection held gently in your archive.
        </p>
      </div>

      <div className="relative">
        <span className="material-symbols-outlined text-[18px] text-outline absolute left-4 top-1/2 -translate-y-1/2">
          search
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search titles, words, or #tags..."
          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-surface-container-lowest shadow-sm border border-surface-container-high font-body-sm text-body-sm text-on-surface placeholder:text-outline-variant focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`px-4 py-1.5 rounded-full font-label-md text-label-md whitespace-nowrap transition-all ${
              filter === opt
                ? 'bg-primary text-on-primary shadow-sm'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            {opt === 'all' ? 'All Pages' : opt}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className="p-5 rounded-2xl bg-surface-container-lowest shadow-sm h-28 animate-pulse"
            />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container-lowest shadow-sm text-center space-y-2">
          <p className="font-quote text-quote text-on-surface-variant italic">
            “No pages match this quiet filter.”
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setSearch('');
            }}
            className="text-primary font-label-md text-label-md hover:underline"
          >
            Show all scrolls
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => (
            <article
              key={entry._id}
              onClick={() => setActiveEntry(entry)}
              className="p-5 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col space-y-3 hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-label-sm text-label-sm text-tertiary">
                      {formatEntryDate(entry.recordedAt || entry.createdAt)}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant text-[10px] font-medium">
                      {entry.mood}
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-on-surface mt-1">
                    {entry.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={(e) => handleToggleBookmark(entry._id, e)}
                  className="p-1"
                >
                  <span
                    className={`material-symbols-outlined text-[18px] ${
                      entry.isBookmarked
                        ? 'text-primary material-symbols-filled'
                        : 'text-outline-variant hover:text-primary'
                    }`}
                  >
                    bookmark
                  </span>
                </button>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                {entry.content}
              </p>
              {entry.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {entry.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <EntryDetailModal
        entry={activeEntry}
        onClose={() => setActiveEntry(null)}
        onToggleBookmark={(id) => handleToggleBookmark(id)}
        onDelete={handleDeleteEntry}
      />
    </div>
    </>
  );
}
