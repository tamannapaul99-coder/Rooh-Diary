import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import SeoHead from '../components/SeoHead';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setStatus({ type: 'error', text: 'Please enter your name.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (cleanMsg.length < 10) {
      setStatus({
        type: 'error',
        text: 'Please share a message of at least 10 characters.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });
    try {
      const { data } = await api.post('/contact', {
        name: cleanName,
        email: cleanEmail,
        subject: subject.trim() || 'General Inquiry',
        message: cleanMsg,
      });
      setStatus({ type: 'success', text: data.message });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not send message right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Contact Rooh Diary – Reach Out Gently"
        description="Have feedback, questions, or ideas for Rooh Diary? Send us a message through our contact form or connect with us."
        path="/contact"
      />

      <div className="max-w-5xl mx-auto px-5 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 animate-gentle-in">
        <div className="lg:col-span-5 space-y-6">
          <span className="inline-block px-3.5 py-1 rounded-full bg-surface-container-low text-tertiary font-label-sm text-label-sm">
            Contact Us
          </span>
          <h1 className="font-headline-xl-mobile sm:font-headline-lg text-headline-xl-mobile sm:text-headline-lg text-on-surface">
            We are listening gently
          </h1>
          <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
            Whether you have a thoughtful suggestion, a privacy question, or feedback on your
            journaling experience, send us a quiet note here.
          </p>

          <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container space-y-4">
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Quick Links</h2>
            <ul className="space-y-2 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <Link to="/faq" className="text-primary hover:underline">
                  Read Frequently Asked Questions →
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-primary hover:underline">
                  View Privacy &amp; Data Protection →
                </Link>
              </li>
            </ul>

            <div className="pt-2 border-t border-surface-container space-y-2">
              <p className="font-label-sm text-label-sm text-tertiary">Connect</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary"
                >
                  Instagram
                </a>
                <a
                  href="https://www.pinterest.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary"
                >
                  Pinterest
                </a>
                <a
                  href="https://x.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary"
                >
                  X / Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="p-7 sm:p-8 rounded-3xl bg-surface-container-lowest border border-surface-container shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Noor"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5"
              >
                Subject (optional)
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Question, feedback, or suggestion"
                className="w-full px-4 py-3 rounded-xl bg-surface-container-low border border-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-label-sm text-label-sm text-on-surface-variant mb-1.5"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here..."
                required
                className="w-full p-4 rounded-xl bg-surface-container-low border border-surface-container text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/25 resize-none"
              />
            </div>

            {status.text && (
              <div
                role="alert"
                className={`px-4 py-3 rounded-xl font-body-sm text-body-sm ${
                  status.type === 'error'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-primary-fixed/60 text-on-primary-fixed'
                }`}
              >
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label-lg text-label-lg transition-colors disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
