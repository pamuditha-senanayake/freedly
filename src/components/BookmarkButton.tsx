"use client";

import { useState, useEffect } from 'react';
import { Bookmark } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { checkIsBookmarked, toggleBookmark } from '@/utils/bookmarks';

interface BookmarkButtonProps {
  title: string;
  summary: string;
  link: string;
  category: string;
  thumbnail?: string | null;
  published?: string;
}

export default function BookmarkButton({
  title,
  summary,
  link,
  category,
  thumbnail,
  published,
}: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    checkIsBookmarked(title, supabase).then((res) => {
      setIsBookmarked(res);
      setLoading(false);
    });
  }, [title, supabase]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      const res = await toggleBookmark(
        { title, summary, link, category, thumbnail, published },
        supabase
      );
      if (res === null) {
        alert("Please sign in to save articles.");
      } else {
        setIsBookmarked(res);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return null;

  return (
    <button
      onClick={handleToggle}
      className="btn btn-outline"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        color: isBookmarked ? '#e2a300' : 'var(--text-secondary)',
        borderColor: isBookmarked ? '#e2a300' : 'var(--border-color)',
        padding: '8px 16px',
        borderRadius: '24px',
        cursor: 'pointer',
        backgroundColor: 'transparent'
      }}
      title={isBookmarked ? "Remove bookmark" : "Bookmark article"}
    >
      <Bookmark size={18} fill={isBookmarked ? "#e2a300" : "none"} />
      <span>{isBookmarked ? "Bookmarked" : "Bookmark"}</span>
    </button>
  );
}
