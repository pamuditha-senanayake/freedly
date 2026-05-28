'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import styles from './ProfileView.module.css'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface ProfileData {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: string
  created_at: string
}

interface BookmarkedArticle {
  id: string
  title: string
  slug: string
  summary: string | null
  image_url: string | null
  url: string
  published_at: string | null
  category: string
}

export default function ProfileView() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [bookmarks, setBookmarks] = useState<BookmarkedArticle[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchProfileAndBookmarks = async () => {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      if (authError || !user) {
        router.push('/auth/login')
        return
      }

      setEmail(user.email ?? null)

      // Fetch profile
      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (profileError) {
        console.error('Error fetching profile:', profileError)
      } else {
        setProfile(profileData)
      }

      // Fetch bookmarks
      const { data: bookmarksData, error: bookmarksError } = await supabase
        .from('bookmarks')
        .select(`
          created_at,
          articles (
            id,
            title,
            slug,
            summary,
            image_url,
            url,
            published_at,
            categories (
              name
            )
          )
        `)
        .eq('user_id', user.id)

      if (!bookmarksError && bookmarksData) {
        const formatted: BookmarkedArticle[] = bookmarksData
          .map((b: any) => {
            const art = b.articles
            if (!art) return null
            return {
              id: art.id,
              title: art.title,
              slug: art.slug,
              summary: art.summary,
              image_url: art.image_url,
              url: art.url,
              published_at: art.published_at,
              category: art.categories?.name || 'News'
            }
          })
          .filter(Boolean) as BookmarkedArticle[]
        setBookmarks(formatted)
      }

      setLoading(false)
    }

    fetchProfileAndBookmarks()
  }, [supabase, router])

  const handleRemoveBookmark = async (articleId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('user_id', user.id)
        .eq('article_id', articleId)

      if (error) throw error

      setBookmarks(prev => prev.filter(b => b.id !== articleId))
    } catch (err) {
      console.error('Error removing bookmark:', err)
    }
  }

  if (loading) {
    return <div className={styles.loading}>Loading profile...</div>
  }

  if (!profile) {
    return <div className={styles.loading}>Error loading profile.</div>
  }

  const initials = profile.full_name
    ? profile.full_name.split(' ').map(n => n[0]).join('').toUpperCase()
    : '?'

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.avatar}>
            {initials}
          </div>
          <div className={styles.titleGroup}>
            <h1>{profile.full_name || 'Anonymous User'}</h1>
            <span className={styles.roleBadge}>{profile.role}</span>
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoItem}>
            <label>Email Address</label>
            <p>{email}</p>
          </div>
          <div className={styles.infoItem}>
            <label>Member Since</label>
            <p>{new Date(profile.created_at).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric'
            })}</p>
          </div>
        </div>

        <div className={styles.bookmarksSection}>
          <h2 className={styles.bookmarksTitle}>Saved Articles</h2>
          {bookmarks.length > 0 ? (
            <div className={styles.bookmarksList}>
              {bookmarks.map((bookmark) => (
                <div key={bookmark.id} className={styles.bookmarkItem}>
                  <div className={styles.bookmarkInfo}>
                    <div className={styles.bookmarkMeta}>
                      <span className={styles.bookmarkCategory}>{bookmark.category}</span>
                      {bookmark.published_at && (
                        <span className={styles.bookmarkDate}>
                          • {new Date(bookmark.published_at).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      )}
                    </div>
                    <Link href={`/article/${bookmark.slug}`} className={styles.bookmarkHeadline}>
                      {bookmark.title}
                    </Link>
                  </div>
                  <button
                    onClick={() => handleRemoveBookmark(bookmark.id)}
                    className={styles.removeBtn}
                  >
                    Unsave
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className={styles.noBookmarks}>
              <p>You haven&apos;t saved any articles yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
