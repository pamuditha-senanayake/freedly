"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Bookmark } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { checkIsBookmarked, toggleBookmark } from '@/utils/bookmarks';

export default function SwipeCard({ articles }: { articles: any[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [leaveX, setLeaveX] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const supabase = createClient();

  const currentArticle = articles[currentIndex];

  useEffect(() => {
    if (currentArticle) {
      checkIsBookmarked(currentArticle.title, supabase).then(setIsBookmarked);
    }
  }, [currentIndex, currentArticle, supabase]);

  if (currentIndex >= articles.length) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '8px' }}>You've caught up!</h2>
        <p style={{ color: 'var(--text-secondary)' }}>No more recommended articles right now.</p>
      </div>
    );
  }

  const handleSwipe = (direction: 'left' | 'right') => {
    setLeaveX(direction === 'right' ? 1000 : -1000);
    setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
      setLeaveX(0);
    }, 200); // Wait for exit animation
  };

  const handleDragEnd = (e: any, info: any) => {
    if (info.offset.x > 100) {
      handleSwipe('right');
    } else if (info.offset.x < -100) {
      handleSwipe('left');
    }
  };

  const handleBookmarkToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const result = await toggleBookmark({
        title: currentArticle.title,
        summary: currentArticle.summary,
        link: currentArticle.link,
        category: currentArticle.category,
        thumbnail: currentArticle.thumbnail,
        published: currentArticle.published
      }, supabase);

      if (result === null) {
        alert("Please sign in to save articles.");
      } else {
        setIsBookmarked(result);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: '400px', margin: '0 auto', height: '600px', position: 'relative' }}>
      <AnimatePresence>
        <motion.div
          key={currentIndex}
          initial={{ x: 0, opacity: 1, scale: 1 }}
          animate={{ x: leaveX, opacity: leaveX ? 0 : 1 }}
          exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          onDragEnd={handleDragEnd}
          style={{
            position: 'absolute',
            top: 0,
            width: '100%',
            height: '480px',
            backgroundColor: 'var(--bg-primary)',
            borderRadius: '24px',
            boxShadow: '0 20px 40px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            cursor: 'grab'
          }}
          whileTap={{ cursor: 'grabbing' }}
        >
          <div style={{ position: 'relative', width: '100%', height: '240px', flexShrink: 0 }}>
            {currentArticle.thumbnail ? (
              <img 
                src={currentArticle.thumbnail} 
                alt={currentArticle.title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                draggable="false"
              />
            ) : (
              <div style={{ width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.05)' }} />
            )}
            
            {/* Glassmorphism Badge */}
            <div style={{ 
              position: 'absolute', 
              top: '16px', 
              left: '16px', 
              padding: '6px 12px', 
              background: 'rgba(255, 255, 255, 0.65)', 
              backdropFilter: 'blur(12px)', 
              WebkitBackdropFilter: 'blur(12px)',
              borderRadius: '20px',
              fontSize: '0.75rem', 
              fontWeight: 700, 
              color: '#222', 
              textTransform: 'uppercase',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
            }}>
              {currentArticle.category}
            </div>
          </div>

          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, margin: '0 0 12px 0', lineHeight: 1.3, color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
              {currentArticle.title}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
              {currentArticle.summary?.replace(/<[^>]*>?/gm, '')}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Control Buttons */}
      <div style={{ position: 'absolute', bottom: '0', display: 'flex', gap: '24px', zIndex: 10 }}>
        <button 
          onClick={() => handleSwipe('left')}
          style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ff4b4b', cursor: 'pointer' }}
          title="Not Interested"
        >
          <X size={28} />
        </button>
        <button 
          onClick={handleBookmarkToggle}
          style={{ width: '48px', height: '48px', borderRadius: '50%', border: 'none', backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isBookmarked ? '#e2a300' : '#4a90e2', cursor: 'pointer', marginTop: '6px' }}
          title={isBookmarked ? "Remove from list" : "Save to list"}
        >
          <Bookmark size={20} fill={isBookmarked ? "#e2a300" : "none"} />
        </button>
        <button 
          onClick={() => handleSwipe('right')}
          style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', backgroundColor: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4CAF50', cursor: 'pointer' }}
          title="Interested"
        >
          <Check size={28} />
        </button>
      </div>
    </div>
  );
}
