import { createContext, useContext, useState, type ReactNode } from 'react'
import { load, save } from '../lib/storage'
import type { StoreProfile } from '../types'

// Simulated sign-in. Profiles stay in this browser; passwords are never stored or checked.
export const DEMO_PROFILE: StoreProfile = {
  storeName: 'Sharma General Store',
  ownerName: 'Demo Owner',
  mobile: '9000000000',
  email: 'demo@bulkbridge.example',
  address: 'Shop 4, Main Market Road',
  locality: 'Laxmi Nagar',
  pinCode: '110092',
  orderingMethod: 'Online',
  notifications: { groupUpdates: true, deliveryAlerts: true, newGroups: false },
}

const PROFILE_KEY = 'bulkbridge.profile.v1'
const SESSION_KEY = 'bulkbridge.session.v1'

interface Auth {
  profile: StoreProfile
  signedIn: boolean
  /** Returns false when no profile on this device matches. */
  signIn: (identifier: string) => boolean
  signUp: (profile: StoreProfile) => void
  signOut: () => void
  updateProfile: (profile: StoreProfile) => void
}

const AuthContext = createContext<Auth | null>(null)

const matches = (p: StoreProfile, id: string) =>
  p.email.toLowerCase() === id.trim().toLowerCase() || p.mobile === id.replace(/\D/g, '').slice(-10)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState(() => load<StoreProfile>(PROFILE_KEY) ?? DEMO_PROFILE)
  const [signedIn, setSignedIn] = useState(() => load<boolean>(SESSION_KEY) === true)

  const store = (p: StoreProfile) => {
    setProfile(p)
    save(PROFILE_KEY, p)
  }
  const session = (on: boolean) => {
    setSignedIn(on)
    save(SESSION_KEY, on || null)
  }

  const value: Auth = {
    profile,
    signedIn,
    signIn(identifier) {
      if (!matches(profile, identifier)) {
        if (!matches(DEMO_PROFILE, identifier)) return false
        store(DEMO_PROFILE)
      }
      session(true)
      return true
    },
    signUp(p) {
      store(p)
      session(true)
    },
    signOut: () => session(false),
    updateProfile: store,
  }
  return <AuthContext value={value}>{children}</AuthContext>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
