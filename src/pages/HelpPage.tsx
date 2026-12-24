import React from 'react';
import { Link } from 'react-router-dom';
import { CircleHelp, Mail, MapPin, PackageSearch } from 'lucide-react';

const helpTopics = [
  { title: 'Track an order', description: 'Check order progress and seller updates in your account.', icon: PackageSearch, href: '/orders' },
  { title: 'Delivery and pickup', description: 'GreenGrow listings show local delivery distance and pickup details.', icon: MapPin, href: '/products' },
];

export const HelpPage: React.FC = () => (
  <main className="mx-auto w-full max-w-4xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
    <header><p className="text-xs font-bold uppercase tracking-widest text-emerald-700">We’re here to help</p><h1 className="mt-1 font-display text-2xl font-extrabold text-stone-900 sm:text-3xl">Help &amp; Support</h1><p className="mt-1 text-sm text-stone-500">Get help with your GreenGrow orders and local delivery.</p></header>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {helpTopics.map(({ title, description, icon: Icon, href }) => <Link key={title} to={href} className="group rounded-2xl border border-stone-200/80 bg-white/90 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"><Icon className="h-5 w-5 text-emerald-700" /><h2 className="mt-3 font-display text-base font-bold text-stone-900">{title}</h2><p className="mt-1 text-sm text-stone-600">{description}</p></Link>)}
    </div>
    <section className="rounded-2xl border border-emerald-100 bg-emerald-50/80 p-5"><div className="flex items-start gap-3"><CircleHelp className="mt-0.5 h-5 w-5 text-emerald-800" /><div><h2 className="font-display text-base font-bold text-stone-900">Need more help?</h2><p className="mt-1 text-sm text-stone-600">Reach our customer support team for questions about an order or account.</p><a href="mailto:support@greengrow.example" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:underline"><Mail className="h-4 w-4" /> Email GreenGrow support</a></div></div></section>
  </main>
);
