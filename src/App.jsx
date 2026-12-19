import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

// ====== এখানে আপনার আসল তথ্য বসান ======
const SHOP = {
  name: "Graphics Idea",
  tagline: "Printing and Suppliers",
  phone: "+880 1813-929191",
  address: "রাহেলা কমপ্লেক্স, বদরমোকাম মসজিদের পার্শ্বে, সদর, কক্সবাজার।",
  email: "g.ideacox@gmail.com",
};

const SERVICES = [
  ["Digital Banner (PVC)"],
  ["Pana Flex Print"],
  ["Sticker Print"],
  ["Reflective Sticker"],
  ["Lighting Signboard"],
  ["Poster, Leaflet"],
  ["Visiting Card"],
  ["Cash Memo, Invoice"],
  ["Crests"],
];



const btnDark =
  "inline-flex items-center justify-center rounded-full bg-ink px-7 py-3 font-semibold text-white transition-colors hover:bg-brand hover:text-ink";






function Services() {
  return (
    <section id="services" className="bg-ink text-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <h2 className="font-display text-3xl font-bold leading-[1.3] md:text-5xl">আমাদের সেবাসমূহ</h2>
        <p className="mt-3 text-lg text-white/70">সহ সব ধরনের ছাপার কাজ করা হয়।</p>

        <ul className="mt-10 grid gap-x-16 md:grid-cols-2">
          {SERVICES.map(([bn, en]) => (
            <li key={en} className="flex items-baseline gap-4 border-b border-white/25 py-4">
              <span className="text-brand" aria-hidden="true">◆</span>
              <span className="font-display text-xl font-semibold md:text-2xl">{bn}</span>
              <span className="ml-auto text-right text-sm text-white/60">{en}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Crests() {
  return (
    <section id="crests" className="bg-mist">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div className="mx-auto w-full max-w-sm rounded-full border-[14px] border-black/15 bg-white p-8">
          <img src="/crests.jpg" alt="বিভিন্ন ডিজাইনের ক্রেস্ট" className="w-full" />
        </div>
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.3] md:text-5xl">ক্রেস্টের কালেকশন আছে</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-black/70">
            সম্মাননা, পুরস্কার বা স্মারক উপহারের জন্য বিভিন্ন ডিজাইনের ক্রেস্ট আমাদের কাছে পাওয়া যায়।
            পছন্দের ডিজাইন দেখতে ও দাম জানতে সরাসরি যোগাযোগ করুন।
          </p>
          <a href="#contact" className={btnDark + " mt-8"}>ক্রেস্টের খোঁজ নিন</a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    ["ফোন", SHOP.phone, `tel:${SHOP.phone}`],
    ["ঠিকানা", SHOP.address],
    ["ইমেইল", SHOP.email, `mailto:${SHOP.email}`],
  ];
  return (
    <section id="contact" className="bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr] md:py-24">
        <div>
          <h2 className="font-display text-3xl font-bold leading-[1.3] md:text-5xl">
            অর্ডার দিতে বা দাম জানতে যোগাযোগ করুন
          </h2>
          <dl className="mt-8">
            {rows.map(([label, value, href]) => (
              <div key={label} className="flex gap-6 border-b border-black/15 py-4">
                <dt className="w-20 shrink-0 font-semibold text-black/60">{label}</dt>
                <dd className="text-lg font-medium">
                  {href ? <a href={href} className="hover:text-brand">{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto w-56 rounded-2xl border-2 border-ink p-4 text-center">
          <img src="/qr.jpg" alt="QR কোড" className="w-full" />
          <p className="mt-2 text-sm font-semibold text-black/70">Scan Here</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear().toLocaleString("bn-BD", { useGrouping: false });
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <img src="/logo.jpg" alt="" className="h-9 w-9 rounded-full" />
          <span className="font-display font-bold">{SHOP.name} {SHOP.tagline}</span>
        </div>
        <p className="text-sm text-white/60">© {year} {SHOP.name}। সর্বস্বত্ব সংরক্ষিত।</p>
      </div>
    </footer>
  );
}

function Home() {
  return (
    <>
      <Navbar/>
      <main>
        <Hero/>
        <Services />
        <Crests />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
