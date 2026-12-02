import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MOOD_BADGE = {
  Quiet: { bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-primary' },
  Fragile: { bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  Grateful: { bg: 'bg-[#F7EFE6]', text: 'text-[#534436]', dot: 'bg-[#D8A77E]' },
  Heavy: { bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
  Yearning: { bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
  Reflective: { bg: 'bg-[#EDE8F2]', text: 'text-[#4B4359]', dot: 'bg-[#8F81A3]' },
  Hopeful: { bg: 'bg-[#E8EFEA]', text: 'text-[#2F4D3C]', dot: 'bg-primary' },
  Vulnerable: { bg: 'bg-[#F5ECEB]', text: 'text-[#593F3E]', dot: 'bg-[#B88684]' },
  Tired: { bg: 'bg-[#E6EAEB]', text: 'text-[#364245]', dot: 'bg-[#7A8E91]' },
};

export function formatEntryDate(recordedAt) {
  const d = new Date(recordedAt);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = d.toDateString() === yesterday.toDateString();

  const timeStr = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  if (isToday) return `Today · ${timeStr}`;
  if (isYesterday) return `Yesterday · ${timeStr}`;
  return `${d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} · ${timeStr}`;
}

export default function EntryDetailModal({ entry, onClose, onToggleBookmark, onDelete }) {
  const navigate = useNavigate();
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  if (!entry) return null;

  const badge = MOOD_BADGE[entry.mood] || MOOD_BADGE.Quiet;

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-inverse-surface/40 backdrop-blur-md p-0 sm:p-4">
      <div className="w-full max-w-lg bg-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-6 shadow-xl space-y-4 max-h-[88vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-label-sm text-label-sm text-tertiary">
                {formatEntryDate(entry.recordedAt || entry.createdAt)}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${badge.bg} ${badge.text}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                {entry.mood}
              </span>
            </div>
            <h2 className="font-headline-md text-headline-md text-on-surface mt-1.5">
              {entry.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {entry.promptUsed && (
          <div className="px-4 py-2.5 rounded-2xl bg-tertiary-fixed/30 text-on-tertiary-fixed-variant font-body-sm text-body-sm italic">
            Inquiry: “{entry.promptUsed}”
          </div>
        )}

        <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed whitespace-pre-wrap">
          {entry.content}
        </p>

        {entry.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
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

        <div className="pt-3 border-t border-surface-container flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleBookmark?.(entry._id)}
              className="px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-surface-container text-on-surface font-label-sm text-label-sm flex items-center gap-1.5 transition-colors"
            >
              <span
                className={`material-symbols-outlined text-[18px] ${
                  entry.isBookmarked ? 'text-primary material-symbols-filled' : 'text-outline-variant'
                }`}
              >
                bookmark
              </span>
              <span>{entry.isBookmarked ? 'Saved' : 'Bookmark'}</span>
            </button>

            {!confirmingDelete ? (
              <button
                type="button"
                onClick={() => setConfirmingDelete(true)}
                className="px-3.5 py-2 rounded-full bg-surface-container-low hover:bg-error-container/50 text-on-surface-variant hover:text-error font-label-sm text-label-sm flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-[16px]">mode_heat</span>
                <span>Dissolve</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onDelete?.(entry._id)}
                className="px-3.5 py-2 rounded-full bg-error-container text-on-error-container font-label-sm text-label-sm"
              >
                Confirm Dissolve
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              navigate(`/write/${entry._id}`);
            }}
            className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-md text-label-md flex items-center gap-1.5 transition-colors"
          >
            <span className="material-symbols-outlined text-[16px]">edit</span>
            <span>Edit Page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
