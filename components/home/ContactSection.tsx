'use client';

import * as React from 'react';
import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message.');
      }

      setStatus('success');
      setFeedback('Message delivered. I will respond directly within 24 hours.');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(err instanceof Error ? err.message : 'Something went wrong. Please email directly.');
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-10 xl:px-14 bg-[#FAF8F5] border-t border-[#E6DDF5]"
    >
      <div className="w-full max-w-[1680px] 2xl:max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Coordinates */}
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#7C3AED]">
              06 · Direct Dispatch
            </span>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl tracking-[-0.03em] text-[#140E24]">
              Let’s Build Resilient Systems
            </h2>
            <p className="text-sm sm:text-base text-[#554B66] leading-relaxed">
              Open to Backend &amp; Founding Engineer roles, distributed architecture consulting,
              and studio builds via{' '}
              <a
                href="https://sowebuild.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7C3AED] hover:underline"
              >
                SoWeBuild.in
              </a>
              .
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs sm:text-sm text-[#140E24]">
              <a
                href="mailto:omthakur2366@gmail.com"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E6DDF5] hover:border-[#7C3AED]/45 transition-colors"
              >
                <Mail className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span>omthakur2366@gmail.com</span>
              </a>
              <a
                href="tel:+917756898550"
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E6DDF5] hover:border-[#7C3AED]/45 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span>+91 7756898550</span>
              </a>
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E6DDF5] text-[#554B66]">
                <MapPin className="w-4 h-4 text-[#7C3AED] shrink-0" />
                <span>Mumbai, Maharashtra, India (IST)</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 p-7 sm:p-9 rounded-3xl bg-white border border-[#E6DDF5] shadow-[0_2px_6px_rgba(20,14,36,0.04)] space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#554B66] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] focus:border-[#7C3AED] focus:outline-none text-sm text-[#140E24]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#554B66] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] focus:border-[#7C3AED] focus:outline-none text-sm text-[#140E24]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#554B66] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, architecture challenge, or project..."
                className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E6DDF5] focus:border-[#7C3AED] focus:outline-none text-sm text-[#140E24] resize-none"
              />
            </div>

            {feedback && (
              <div
                className={`flex items-center gap-2 p-3 rounded-xl text-xs font-mono ${
                  status === 'success'
                    ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]'
                    : 'bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]'
                }`}
              >
                {status === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{feedback}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#140E24] hover:bg-[#7C3AED] disabled:opacity-60 text-white font-sans text-sm font-semibold transition-colors cursor-pointer w-full sm:w-auto"
            >
              <Send className="w-4 h-4" />
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
