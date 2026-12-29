import type { OrderingMethod, StoreProfile } from '../types'
import { Field } from './Field'

export type ProfileErrors = Partial<Record<string, string>>
export type ProfileDetails = Omit<StoreProfile, 'notifications'>

export function readProfile(data: FormData): ProfileDetails {
  const get = (k: string) => String(data.get(k) ?? '').trim()
  return {
    storeName: get('storeName'), ownerName: get('ownerName'), mobile: get('mobile').replace(/\D/g, '').slice(-10), email: get('email'),
    address: get('address'), locality: get('locality'), pinCode: get('pinCode'), orderingMethod: get('orderingMethod') as OrderingMethod,
  }
}

export function validateProfile(p: ProfileDetails): ProfileErrors {
  const e: ProfileErrors = {}
  if (!p.storeName) e.storeName = 'Enter your store name'
  if (!p.ownerName) e.ownerName = "Enter the owner's name"
  if (!/^[6-9]\d{9}$/.test(p.mobile)) e.mobile = 'Enter a 10-digit mobile number'
  if (!/^\S+@\S+\.\S+$/.test(p.email)) e.email = 'Enter a valid email address'
  if (!p.address) e.address = 'Enter your store address'
  if (!p.locality) e.locality = 'Enter your area or locality'
  if (!/^[1-9]\d{5}$/.test(p.pinCode)) e.pinCode = 'Enter a 6-digit PIN code'
  return e
}

/** Store fields shared by sign-up and settings. */
export function ProfileFields({ defaults, errors }: { defaults?: StoreProfile; errors: ProfileErrors }) {
  const f = (name: keyof ProfileDetails) => ({ name, defaultValue: defaults?.[name], error: errors[name] })
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Store name" autoComplete="organization" {...f('storeName')} />
      <Field label="Owner name" autoComplete="name" {...f('ownerName')} />
      <Field label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" {...f('mobile')} />
      <Field label="Email" type="email" autoComplete="email" {...f('email')} />
      <Field label="Store address" autoComplete="street-address" className="sm:col-span-2" {...f('address')} />
      <Field label="Area / locality" {...f('locality')} />
      <Field label="PIN code" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...f('pinCode')} />
      <fieldset className="sm:col-span-2">
        <legend className="mb-1.5 text-xs font-medium">Preferred ordering method</legend>
        <div className="grid grid-cols-3 gap-2.5">
          {(['Online', 'WhatsApp', 'Phone call'] as const).map((m) => (
            <label key={m} className="flex h-11 cursor-pointer items-center justify-center rounded-[7px] border border-line px-2 text-[13px] font-medium transition-colors hover:border-slate/50 has-checked:border-teal has-checked:bg-teal-soft has-checked:text-navy has-focus-visible:ring-2 has-focus-visible:ring-teal">
              <input type="radio" name="orderingMethod" value={m} defaultChecked={(defaults?.orderingMethod ?? 'Online') === m} className="sr-only" />{m}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  )
}
