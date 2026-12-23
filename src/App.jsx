import { useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Services from "./components/Services/Services";
import Crests from "./components/Crests/Crests";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";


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
