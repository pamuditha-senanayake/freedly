'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import styles from './ProfileView.module.css'
import { useRouter } from 'next/navigation'

interface ProfileData {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: string
  created_at: string
}

export default function ProfileView() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user }, error: authError } = await supabase.auth.getUser()
      
      if (authError || !user) {
        router.push('/auth/login')
        return
      }

      setEmail(user.email ?? null)

      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (error) {
        console.error('Error fetching profile:', error)
      } else {
        setProfile(data)
      }
      setLoading(false)
    }

    fetchProfile()
  }, [supabase, router])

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
      </div>
    </div>
  )
}
