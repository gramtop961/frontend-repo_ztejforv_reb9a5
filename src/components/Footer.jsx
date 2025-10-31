import React from 'react';

const Footer = () => {
  return (
    <footer id="cta" className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">Concierge Gifting</h3>
            <p className="mt-3 text-gray-600 max-w-prose">
              Let our team curate something extraordinary. Share the occasion and recipient style—we’ll craft a bespoke selection and handle everything end-to-end.
            </p>
            <div className="mt-6 flex gap-3">
              <a href="#" className="inline-flex items-center rounded-full bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-black transition-colors shadow-sm">
                Start a Consultation
              </a>
              <a href="#" className="inline-flex items-center rounded-full bg-white text-gray-900 px-6 py-3 text-sm font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors shadow-sm">
                Email the Concierge
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6">
            <form className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" className="mt-1 w-full rounded-lg border-gray-300 focus:border-gray-900 focus:ring-gray-900" placeholder="Jane Doe" />
              </div>
              <div className="sm:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" className="mt-1 w-full rounded-lg border-gray-300 focus:border-gray-900 focus:ring-gray-900" placeholder="jane@domain.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea rows="4" className="mt-1 w-full rounded-lg border-gray-300 focus:border-gray-900 focus:ring-gray-900" placeholder="Share the occasion, style, and timeline..." />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="w-full inline-flex items-center justify-center rounded-lg bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-black transition-colors">
                  Send Request
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Éclat Gifts. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-gray-700">Privacy</a>
            <a href="#" className="hover:text-gray-700">Terms</a>
            <a href="#" className="hover:text-gray-700">Care Guide</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
