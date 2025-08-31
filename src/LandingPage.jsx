/*
LandingPage.jsx
Single-file React component using Tailwind CSS and Framer Motion.

How to use:
1. Make sure your project has Tailwind CSS configured.
   (https://tailwindcss.com/docs/installation)
2. Install framer-motion: `npm install framer-motion`
3. Place this file in your `src/components` (or pages) and import it into your app.

Notes & optimizations included inside comments.
*/

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Reusable small components
function IconSpark() {
  return (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
      <defs>
        <linearGradient id="g1" x1="0" x2="1">
          <stop offset="0" stopColor="#7c3aed" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <path d="M12 2L13.8 8.3L20 9.3L15 13.5L16.2 19.8L12 16.5L7.8 19.8L9 13.5L4 9.3L10.2 8.3L12 2Z" fill="url(#g1)" />
    </svg>
  );
}

function Button({ children, className = '', ...props }) {
  return (
    <button
      className={`inline-flex items-center gap-2 rounded-full px-5 py-3 font-medium shadow-sm transition transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-opacity-30 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function Input({ label, id, type = 'text', value, onChange, required = false, placeholder = '', ...props }) {
  return (
    <label htmlFor={id} className="block text-sm">
      <span className="text-gray-700 dark:text-gray-200">{label}{required && <span className="text-indigo-500"> *</span>}</span>
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        {...props}
      />
    </label>
  );
}

function TextArea({ label, id, value, onChange, placeholder = '' }) {
  return (
    <label htmlFor={id} className="block text-sm">
      <span className="text-gray-700 dark:text-gray-200">{label}</span>
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={4}
        className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />
    </label>
  );
}

// Modal form component
function TrialModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [cls, setCls] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!open) {
      // reset when closed
      setName(''); setEmail(''); setPhone(''); setCls(''); setMessage(''); setError(''); setSuccess(false);
    }
  }, [open]);

  function validate() {
    if (!name.trim()) return 'Please enter your name.';
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) return 'Please enter a valid email.';
    if (!phone.match(/^\+?[0-9\s-]{7,15}$/)) return 'Please enter a valid phone number.';
    if (!cls) return 'Please select a class.';
    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setError('');
    if (v) { setError(v); return; }
    setSubmitting(true);

    try {
      // Simulated submit (replace with real API integration)
      await new Promise((r) => setTimeout(r, 900));
      setSuccess(true);
      // Here you'd typically call your API, e.g. fetch('/api/trial', {method:'POST', body: JSON.stringify({...})})
    } catch (err) {
      setError('Submission failed. Try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
        >
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          />

          <motion.div
            className="relative z-10 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl dark:bg-gray-900"
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1, transition: { type: 'spring', stiffness: 300, damping: 24 } }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold">Start your free trial</h3>
                <p className="mt-1 text-sm text-gray-500">No credit card required — 7-day full access.</p>
              </div>
              <button onClick={onClose} aria-label="Close modal" className="-m-2 rounded-md p-2 text-gray-500 hover:text-gray-700">
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 6L18 18M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Input id="name" label="Name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Jane Doe" />
              <Input id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@company.com" />
              <Input id="phone" label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} required placeholder="+1 555 123 4567" />

              <label className="block text-sm">
                <span className="text-gray-700 dark:text-gray-200">Class <span className="text-indigo-500">*</span></span>
                <select
                  id="class"
                  value={cls}
                  onChange={(e) => setCls(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="">Select a class</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </label>

              <div className="md:col-span-2">
                <TextArea id="message" label="Message" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your goals..." />
              </div>

              <div className="md:col-span-2 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <input id="optin" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" defaultChecked />
                  <label htmlFor="optin" className="text-sm text-gray-600">Send me occasional updates</label>
                </div>

                <div className="flex items-center gap-3">
                  <Button type="button" onClick={onClose} className="bg-gray-100 text-gray-700">Cancel</Button>
                  <Button type="submit" className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white">
                    {submitting ? 'Submitting...' : 'Request Trial'}
                  </Button>
                </div>
              </div>

              {error && <div className="md:col-span-2 text-sm text-red-600">{error}</div>}
              {success && <div className="md:col-span-2 rounded-md bg-green-50 p-3 text-sm text-green-800">Thanks — we received your request! We'll contact you shortly.</div>}

            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function LandingPage() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="mx-auto max-w-7xl px-6 py-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-white/80 p-2 shadow-sm dark:bg-gray-800">
              <IconSpark />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-none">EduPulse</h1>
              <p className="text-xs text-gray-500">Learn. Practice. Grow.</p>
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <a className="text-sm text-gray-600 hover:text-gray-900">Features</a>
            <a className="text-sm text-gray-600 hover:text-gray-900">Pricing</a>
            <a className="text-sm text-gray-600 hover:text-gray-900">Teachers</a>
            <Button onClick={() => setOpenModal(true)} className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white">Start Free Trial</Button>
          </div>

          <div className="md:hidden">
            <Button onClick={() => setOpenModal(true)} className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white">Trial</Button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <main className="mx-auto max-w-7xl px-6 lg:px-8">
        <section className="grid grid-cols-1 gap-10 md:grid-cols-2 items-center py-12">
          <div>
            <motion.h2 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 0.05 } }}>
              Transform learning with live classes and hands-on practice
            </motion.h2>

            <motion.p className="mt-4 max-w-xl text-lg text-gray-600" initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { delay: 0.12 } }}>
              Join thousands of students mastering skills through guided lessons, community support, and real-world projects. Start with a free 7-day trial — no credit card required.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.2 } }}>
              <Button onClick={() => setOpenModal(true)} className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white">Start Free Trial</Button>
              <Button className="bg-white text-gray-800 shadow-sm">View Curriculum</Button>
            </motion.div>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {/* small feature badges */}
              {['Live Classes', 'Certificates', 'Mentors', 'Projects'].map((t) => (
                <div key={t} className="flex items-center gap-3 rounded-lg border border-gray-100 bg-white p-3 text-sm shadow-sm">
                  <div className="rounded-md bg-indigo-50 p-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 2L15 9H22L16 13L18 20L12 16L6 20L8 13L2 9H9L12 2Z" fill="#7C3AED" />
                    </svg>
                  </div>
                  <div className="text-sm text-gray-700">{t}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual / mockup */}
          <motion.div className="relative mx-auto w-full max-w-md" initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1, transition: { delay: 0.18 } }}>
            <div className="pointer-events-none hidden md:block">
              {/* Decorative layered cards */}
              <div className="relative">
                <div className="absolute -right-8 -top-6 h-64 w-64 -rotate-6 transform rounded-2xl bg-gradient-to-br from-purple-500 to-cyan-400 opacity-30 blur-2xl" />
                <div className="relative z-10 overflow-hidden rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl dark:bg-gray-800">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h3 className="text-md font-semibold">Intro to Web</h3>
                      <p className="text-xs text-gray-500">Mon • 6:00 PM</p>
                    </div>
                    <div className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">Live</div>
                  </div>

                  <div className="h-44 w-full rounded-lg bg-gradient-to-r from-gray-100 to-white dark:from-gray-700 dark:to-gray-800" />

                  <div className="mt-4 flex items-center justify-between text-sm text-gray-600">
                    <div>Students: 18</div>
                    <div>Instructor: Maya</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile illustration */}
            <div className="md:hidden">
              <svg viewBox="0 0 352 220" width="100%" aria-hidden>
                <defs>
                  <linearGradient id="g2" x1="0" x2="1"><stop offset="0" stopColor="#7c3aed" /><stop offset="1" stopColor="#06b6d4" /></linearGradient>
                </defs>
                <rect width="352" height="220" rx="18" fill="url(#g2)" opacity="0.12" />
                <rect x="16" y="24" width="320" height="160" rx="12" fill="#fff" />
              </svg>
            </div>
          </motion.div>
        </section>

        {/* Features / Benefits */}
        <section className="my-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: 'Interactive Sessions', desc: 'Live instructors and Q&A that keep you engaged.' },
            { title: 'Real Projects', desc: 'Build portfolio-ready projects you can show.' },
            { title: '1:1 Mentorship', desc: 'Personalized feedback from industry experts.' },
            { title: 'Career Support', desc: 'Interview prep and placement guidance.' },
          ].map((f) => (
            <motion.div key={f.title} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:bg-gray-900" whileHover={{ y: -6 }}>
              <h4 className="mb-2 text-lg font-semibold">{f.title}</h4>
              <p className="text-sm text-gray-600">{f.desc}</p>
            </motion.div>
          ))}
        </section>

        {/* CTA */}
        <section className="my-12 rounded-2xl border border-gray-100 bg-gradient-to-r from-white to-gray-50 p-6 shadow-sm dark:bg-gray-900">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
            <div>
              <h3 className="text-xl font-bold">Ready to try it out?</h3>
              <p className="mt-1 text-sm text-gray-500">Start your free 7-day trial — cancel anytime.</p>
            </div>
            <div className="mt-3 sm:mt-0">
              <Button onClick={() => setOpenModal(true)} className="bg-gradient-to-r from-purple-600 to-cyan-400 text-white">Start Free Trial</Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-gray-100 pt-8 pb-20 text-sm text-gray-600">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row">
            <div>
              <strong>EduPulse</strong>
              <div className="mt-1 text-xs text-gray-500">© {new Date().getFullYear()} EduPulse — All rights reserved</div>
            </div>

            <div className="flex gap-6">
              <a>Privacy</a>
              <a>Terms</a>
              <a>Contact</a>
            </div>
          </div>
        </footer>

      </main>

      <TrialModal open={openModal} onClose={() => setOpenModal(false)} />
    </div>
  );
}

/*
Implementation notes / performance tips (keep in your project README):
- Use production Tailwind build (PurgeCSS) so unused classes are removed.
- Serve fonts with font-display:swap and subset critical glyphs.
- Replace demo SVGs with optimized SVG files and consider using <picture> with next/image (Next.js) for real imagery.
- Defer non-essential scripts and use code-splitting for heavy libraries. The modal is lightweight; if you add heavy viewers, lazy-load them.
- Replace mock submit logic with a real API endpoint and show server-side validation.
- Accessibility: focus trap in modal would be an important next step (use 'react-aria' or 'focus-trap-react').
*/
