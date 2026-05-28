"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import styles from './Header.module.css';
import { Search, ChevronDown, Hexagon, User, LogOut } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { User as SupabaseUser } from '@supabase/supabase-js';

function HeaderContent() {
  const [query, setQuery] = useState('');
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const isRecommended = pathname === '/recommended';
  const activeCategory = isRecommended 
    ? 'Recommended' 
    : searchParams.get('category') || 'All';
    
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  const links = ['All', 'News', 'Exclusives', 'Guides', 'Recommended'];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link href="/" className={styles.logo} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Hexagon size={20} className={styles.logoIcon} />
          <span>freedly</span>
        </Link>
        <nav className={styles.nav}>
          {links.map((link) => (
            <button 
              key={link} 
              className={`${styles.navItem} ${activeCategory === link ? styles.activeNavItem : ''}`}
              onClick={() => {
                if (link === 'Recommended') {
                  router.push('/recommended');
                } else if (link === 'All') {
                  router.push('/');
                } else {
                  router.push(`/?category=${link}`);
                }
              }}
            >
              {link} <span className={styles.plus}>+</span>
            </button>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        {!isRecommended && (
          <>
            <button className={styles.langSelector} disabled>
              En <ChevronDown size={14} />
            </button>
            <form className={styles.searchBar} onSubmit={handleSearch}>
              <input 
                type="text" 
                placeholder="Article name, tag, category..." 
                className={styles.searchInput}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className={styles.searchBtn}>
                <Search size={16} />
              </button>
            </form>
          </>
        )}

        <div className={styles.authGroup}>
          {user ? (
            <>
              <button className={styles.profileBtn} onClick={() => router.push('/profile')}>
                <User size={16} />
                <span>{user.user_metadata.full_name || 'Profile'}</span>
              </button>
              <button className={styles.signOutBtn} onClick={handleSignOut} title="Sign Out">
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login" className={styles.loginBtn}>Sign In</Link>
              <Link href="/auth/register" className={styles.registerBtn}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default function Header() {
  return (
    <Suspense fallback={
      <header className={styles.header}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <Hexagon size={20} className={styles.logoIcon} />
            <span>freedly</span>
          </div>
        </div>
      </header>
    }>
      <HeaderContent />
    </Suspense>
  );
}
