import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-surface-container text-on-surface mt-auto">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/rooh-emblem.png"
                alt="Rooh Diary logo"
                className="w-8 h-8 rounded-full object-contain"
                width="32"
                height="32"
                loading="lazy"
              />
              <span className="font-headline-sm text-headline-sm text-on-surface">
                Rooh Diary
              </span>
            </Link>
            <p className="font-quote text-[18px] text-primary italic leading-relaxed max-w-sm">
              “A little space for your thoughts. A little peace for your soul.”
            </p>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-sm leading-relaxed">
              An emotional sanctuary journal built for quiet honesty, mindful self-reflection,
              and gentle personal growth.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rooh Diary on Instagram"
                className="px-3 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rooh Diary on Pinterest"
                className="px-3 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                Pinterest
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Rooh Diary on X"
                className="px-3 py-1.5 rounded-full bg-surface-container-lowest border border-surface-container text-label-sm text-on-surface-variant hover:text-primary transition-colors"
              >
                X / Twitter
              </a>
            </div>
          </div>

          {/* Sanctuary Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-label-lg text-label-lg text-on-surface">Sanctuary</h3>
            <ul className="space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <Link to="/about" className="hover:text-primary transition-colors">
                  About Rooh Diary
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-primary transition-colors">
                  Journaling
                </Link>
              </li>
              <li>
                <Link to="/prompts" className="hover:text-primary transition-colors">
                  Journaling Prompts
                </Link>
              </li>
              <li>
                <Link to="/explore" className="hover:text-primary transition-colors">
                  Explore
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-label-lg text-label-lg text-on-surface">Reflections</h3>
            <ul className="space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <Link to="/blog" className="hover:text-primary transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Privacy */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-label-lg text-label-lg text-on-surface">Privacy &amp; Trust</h3>
            <ul className="space-y-2.5 font-body-sm text-body-sm text-on-surface-variant">
              <li>
                <Link to="/privacy-policy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary transition-colors">
                  Terms and Conditions
                </Link>
              </li>
            </ul>
            <p className="font-label-sm text-label-sm text-tertiary pt-1 leading-relaxed">
              Your private journal entries and personal profile are protected behind authentication
              and excluded from search engine indexing.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-surface-container flex flex-col sm:flex-row items-center justify-between gap-3 text-label-sm text-tertiary">
          <p>© {new Date().getFullYear()} Rooh Diary. All rights reserved.</p>
          <p>Emotional Sanctuary Journal • Quietly crafted for honest reflection</p>
        </div>
      </div>
    </footer>
  );
}
