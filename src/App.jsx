import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Crests from "./components/Crests/Crests";
import Contact from "./components/Contact/Contact";


// ====== এখানে আপনার আসল তথ্য বসান ======
const SHOP = {
  name: "Graphics Idea",
  tagline: "Printing and Suppliers",
  phone: "+880 1813-929191",
  address: "Thana Road, beside Badar Mokam Mosque, Sadar, Cox's Bazar 4700",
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
        <Services/>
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
