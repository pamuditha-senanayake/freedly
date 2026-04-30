import Header from '@/components/Header'
import ProfileView from '@/components/Profile/ProfileView'

export const metadata = {
  title: 'My Profile - Freedly',
}

export default function ProfilePage() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content" style={{ display: 'block' }}>
        <ProfileView />
      </main>
    </div>
  )
}
