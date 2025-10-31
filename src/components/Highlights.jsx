import React from 'react';
import { Star, ShieldCheck, Truck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Star,
    title: 'Artisanal Quality',
    desc: 'Small-batch pours and hand-finished details for a truly elevated experience.'
  },
  {
    icon: ShieldCheck,
    title: 'Authenticity Assured',
    desc: 'Sourced from certified ateliers with full provenance and care documentation.'
  },
  {
    icon: Truck,
    title: 'Worldwide Delivery',
    desc: 'White-glove shipping with real-time tracking and discreet packaging.'
  },
  {
    icon: Sparkles,
    title: 'Bespoke Monograms',
    desc: 'Complimentary engraving and letterpress notes for a personal signature.'
  }
];

const CollectionsCard = ({ title, imageUrl, tagline }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-transform hover:-translate-y-0.5">
    <div className="aspect-[4/3] w-full overflow-hidden">
      <img
        src={imageUrl}
        alt={title}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <div className="p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <span className="text-xs font-medium text-gray-500">{tagline}</span>
      </div>
      <button className="mt-3 inline-flex text-sm text-gray-900 font-medium hover:underline">Shop now</button>
    </div>
  </div>
);

const Highlights = () => {
  return (
    <section id="collections" className="relative bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: Feature list */}
          <div>
            <p className="text-sm font-medium text-indigo-600">Why Éclat Gifts</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
              A signature of thoughtfulness
            </h2>
            <p className="mt-4 text-gray-600 max-w-prose">
              We obsess over the details—from the first unwrapping to the final note. Our concierge team crafts every gift to feel intimate, intentional, and unforgettable.
            </p>

            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex gap-3 rounded-xl border border-gray-200 p-4">
                  <span className="mt-0.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">{title}</p>
                    <p className="text-sm text-gray-600">{desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Collection cards */}
          <div className="grid gap-6 sm:grid-cols-2">
            <CollectionsCard
              title="Fragrance Atelier"
              tagline="New"
              imageUrl="https://images.unsplash.com/photo-1556228453-efd1e38749fc?q=80&w=1740&auto=format&fit=crop"
            />
            <CollectionsCard
              title="Glass & Crystal"
              tagline="Signature"
              imageUrl="https://images.unsplash.com/photo-1610701592028-8b38e6bf28bf?q=80&w=1740&auto=format&fit=crop"
            />
            <CollectionsCard
              title="Leather Keepsakes"
              tagline="Monogram"
              imageUrl="https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1740&auto=format&fit=crop"
            />
            <CollectionsCard
              title="Seasonal Curation"
              tagline="Limited"
              imageUrl="https://images.unsplash.com/photo-1541782814452-d6b914b4bdc8?q=80&w=1740&auto=format&fit=crop"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Highlights;
