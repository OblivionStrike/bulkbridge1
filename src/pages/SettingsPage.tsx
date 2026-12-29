import { CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../components/Button'
import { PageHeader } from '../components/PageHeader'
import { ProfileFields, readProfile, validateProfile, type ProfileErrors } from '../components/ProfileFields'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrdersContext'

const toggles = [
  { name: 'groupUpdates', label: 'Group order updates', text: 'When a group you joined is nearly full or filled.' },
  { name: 'deliveryAlerts', label: 'Delivery alerts', text: 'When your stock is on the way.' },
  { name: 'newGroups', label: 'New groups nearby', text: 'When stores in your locality start a group. Preference only in this demo.' },
] as const

export function SettingsPage() {
  const { profile, updateProfile } = useAuth()
  const { resetDemo } = useOrders()
  const [errors, setErrors] = useState<ProfileErrors>({})
  const [message, setMessage] = useState('')

  return (
    <div className="max-w-[760px]">
      <PageHeader title="Profile & Store Settings">Keep your store and delivery details up to date.</PageHeader>
      <form noValidate onChange={() => setMessage('')}
        onSubmit={(e) => {
          e.preventDefault()
          const data = new FormData(e.currentTarget)
          const details = readProfile(data)
          const found = validateProfile(details)
          setErrors(found)
          if (Object.keys(found).length) return setMessage('')
          updateProfile({ ...details, notifications: { groupUpdates: data.has('groupUpdates'), deliveryAlerts: data.has('deliveryAlerts'), newGroups: data.has('newGroups') } })
          setMessage('Changes saved')
        }}>
        <section className="card p-5 sm:p-6">
          <h2 className="mb-5 text-lg font-semibold">Store details</h2>
          <ProfileFields defaults={profile} errors={errors} />
        </section>
        <section className="card mt-5 p-5 sm:p-6">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <div className="mt-2 divide-y divide-line">
            {toggles.map((t) => (
              <label key={t.name} className="flex cursor-pointer items-center justify-between gap-6 py-4 last:pb-0">
                <span><span className="block font-medium">{t.label}</span><span className="text-[13px] text-slate">{t.text}</span></span>
                <span className="relative shrink-0">
                  <input type="checkbox" name={t.name} defaultChecked={profile.notifications[t.name]} className="peer sr-only" />
                  <span aria-hidden className="block h-6 w-11 rounded-full bg-slate/40 transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-teal peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-teal peer-focus-visible:ring-offset-2" />
                </span>
              </label>
            ))}
          </div>
        </section>
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button type="submit">Save Changes</Button>
          <p role="status" className="flex items-center gap-1.5 font-medium text-success">{message && <><CircleCheck className="size-4" aria-hidden />{message}</>}</p>
        </div>
      </form>
      <section className="card mt-8 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
        <div><h2 className="text-lg font-semibold">Demo data</h2><p className="mt-1 text-[13px] text-slate">Undo every order you placed and restore the original sample orders.</p></div>
        <Button variant="secondary" onClick={() => { resetDemo(); setMessage('Sample orders restored') }}>Reset Demo Orders</Button>
      </section>
    </div>
  )
}
