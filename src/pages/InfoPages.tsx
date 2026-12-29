import { useState, type ReactNode } from 'react'
import { Button, ButtonLink } from '../components/Button'
import { Field } from '../components/Field'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { Notice } from '../components/Notice'

function InfoPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-[720px] flex-1 px-5 py-14"><h1 className="text-[32px] font-bold">{title}</h1><div className="mt-6 space-y-4 text-[15px] leading-relaxed">{children}</div></main>
      <Footer />
    </div>
  )
}

export function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <InfoPage title="Contact">
      <p>Want to see how group buying could work in your locality? Tell us what your store buys most.</p>
      {sent ? <Notice>Thanks for trying the form. This is a demo, so your message was not sent to anyone.</Notice> : (
        <form className="card space-y-4 p-6" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          <Field label="Your name" name="name" required autoComplete="name" />
          <Field label="Mobile number" name="phone" type="tel" required autoComplete="tel" />
          <div><label htmlFor="message" className="mb-1.5 block text-xs font-medium">Message</label><textarea id="message" name="message" required rows={4} className="field h-auto! py-2.5" /></div>
          <Button type="submit">Submit Demo Enquiry</Button>
          <p className="text-xs text-slate">Simulated form. Nothing is sent.</p>
        </form>
      )}
    </InfoPage>
  )
}

export const PrivacyPage = () => (
  <InfoPage title="Privacy Policy">
    <p>BulkBridge is a demonstration prototype. It has no server and collects no information about you.</p>
    <p>Store details, orders and preferences you enter are saved only in this browser's local storage. Passwords are never saved.</p>
    <p>To remove everything, clear this site's data in your browser settings.</p>
    <p>The page loads its font from Google Fonts, so your browser contacts Google when it opens.</p>
  </InfoPage>
)

export const TermsPage = () => (
  <InfoPage title="Terms and Conditions">
    <p>This website demonstrates a business idea. No order placed here is real, no payment is taken and no goods are delivered.</p>
    <p>All prices, savings, stores, suppliers and delivery dates are illustrative. They are not offers or quotations.</p>
    <p>In the BulkBridge model, a group order covers one exact product and pack size, each shop pays only for its own quantity, and a group that misses its target is not guaranteed to go ahead.</p>
  </InfoPage>
)

export const NotFoundPage = () => (
  <InfoPage title="Page not found"><p>The page you were looking for does not exist.</p><ButtonLink to="/">Go to Home</ButtonLink></InfoPage>
)
