import { useState } from 'react'
import { UsersList } from './components/UsersList'
import { AnalyticsPanel } from './components/AnalyticsPanel'
import { Login } from './components/Login'
import { useAppStore } from './store/useAppStore'

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  if (pathname === '/login') return <Login />
  const theme = useAppStore((s) => s.theme)
  const toggleTheme = useAppStore((s) => s.toggleTheme)
  const [tab, setTab] = useState<'users' | 'analytics'>('users')

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen text-neutral-900 dark:text-neutral-100 bg-white dark:bg-neutral-900">
        <header className="border-b border-neutral-200 dark:border-neutral-800 sticky top-0 bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
          <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
            <h1 className="text-lg font-semibold">TanStack + Zustand Starter</h1>
            <div className="flex items-center gap-3">
              <button
                className="px-3 py-1.5 rounded-lg bg-brand-500 text-white hover:bg-brand-600 transition"
                onClick={() => setTab('users')}
              >
                Users
              </button>
              <button
                className="px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700"
                onClick={() => setTab('analytics')}
              >
                Analytics
              </button>
              <button className="px-3 py-1.5 rounded-lg border" onClick={toggleTheme}>
                Toggle theme
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 py-6">
          {tab === 'users' ? <UsersList /> : <AnalyticsPanel />}
        </main>
      </div>
    </div>
  )
}
