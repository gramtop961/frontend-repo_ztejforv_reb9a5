import React from 'react';
import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden bg-gradient-to-b from-indigo-50 via-white to-white">
      {/* Spline Scene */}
      <div className="absolute inset-0">
        <Spline scene="https://prod.spline.design/myxXfbNiwnbTpGFp/scene.splinecode" style={{ width: '100%', height: '100%' }} />
        {/* Soft gradient accents that do not block interactions */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-white/30" />
        <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-64 w-[120%] rounded-[50%] blur-3xl opacity-70" style={{background:'radial-gradient(50% 50% at 50% 50%, rgba(167, 139, 250, 0.35) 0%, rgba(255, 255, 255, 0) 60%)'}} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-36 pb-20">
        <div className="max-w-2xl">
          <p className="inline-flex items-center rounded-full bg-white/70 backdrop-blur border border-white/60 px-3 py-1 text-xs font-medium text-gray-700 shadow-sm">
            Luxury Gifting · Hand-finished · Worldwide
          </p>
          <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-gray-900">
            Gifts that whisper elegance
          </h1>
          <p className="mt-5 text-base sm:text-lg text-gray-600 max-w-xl">
            Curated fragrances and bespoke objects, crafted to turn moments into lifelong memories. Each piece is wrapped in quiet sophistication and designed to be remembered.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#collections" className="inline-flex items-center rounded-full bg-gray-900 text-white px-6 py-3 text-sm font-medium hover:bg-black transition-colors shadow-sm">
              Explore Collections
            </a>
            <a href="#cta" className="inline-flex items-center rounded-full bg-white text-gray-900 px-6 py-3 text-sm font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-colors shadow-sm">
              Personal Concierge
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
