/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  Trees,
  Check,
  Star,
  MapPin,
  Clock,
  Phone,
  Send,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Menu,
  Coffee,
  Flame,
  Bath,
  Users,
  Grid,
  Heart,
  Calendar,
  MessageCircle,
  Sparkles,
  Award,
  Waves,
  Instagram,
  Mail
} from "lucide-react";

interface ReviewType {
  id: number;
  author: string;
  avatar: string;
  text: string;
  rating: number;
  date: string;
}

// Crisp SVGs representing the premium "ripped-paper" organic dividers
const RippedEdgeBottom = ({ color = "#F4F6F4" }: { color?: string }) => (
  <div className="relative w-full overflow-hidden leading-none z-10 -mt-1 select-none pointer-events-none h-[22px]">
    <svg
      viewBox="0 0 1440 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute top-0 left-0 w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M0,0 L32,6 L64,12 L96,4 L128,9 L160,2 L192,10 L224,5 L256,11 L288,3 L320,8 L352,1 L384,10 L416,4 L448,11 L480,5 L512,12 L544,3 L576,8 L608,1 L640,9 L672,4 L704,11 L736,5 L768,10 L800,2 L832,9 L864,4 L896,12 L928,5 L960,10 L992,2 L1024,8 L1056,3 L1088,11 L1120,4 L1152,9 L1184,2 L1216,10 L1248,5 L1280,12 L1312,3 L1344,8 L1376,2 L1408,9 L1440,4 L1440,24 L0,24 Z"
        fill={color}
      />
    </svg>
  </div>
);

const RippedEdgeTop = ({ color = "#F4F6F4" }: { color?: string }) => (
  <div className="relative w-full overflow-hidden leading-none z-10 -mb-1 select-none pointer-events-none h-[22px] rotate-180">
    <svg
      viewBox="0 0 1440 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute top-0 left-0 w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M0,0 L32,6 L64,12 L96,4 L128,9 L160,2 L192,10 L224,5 L256,11 L288,3 L320,8 L352,1 L384,10 L416,4 L448,11 L480,5 L512,12 L544,3 L576,8 L608,1 L640,9 L672,4 L704,11 L736,5 L768,10 L800,2 L832,9 L864,4 L896,12 L928,5 L960,10 L992,2 L1024,8 L1056,3 L1088,11 L1120,4 L1152,9 L1184,2 L1216,10 L1248,5 L1280,12 L1312,3 L1344,8 L1376,2 L1408,9 L1440,4 L1440,24 L0,24 Z"
        fill={color}
      />
    </svg>
  </div>
);

const ForestBackgroundElements = () => (
  <div className="absolute inset-x-0 top-0 bottom-0 pointer-events-none overflow-hidden select-none z-0">
    {/* Left Top Fir Tree */}
    <div className="absolute top-[350px] -left-16 opacity-[0.06] text-[#84A59D] w-72 h-72 lg:w-96 lg:h-96">
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
        <path d="M50,10 L85,75 L60,75 L60,95 L40,95 L40,75 L15,75 Z M50,25 L72,67 L28,67 Z" />
      </svg>
    </div>
    
    {/* Right Mid Pine Tree */}
    <div className="absolute top-[850px] -right-20 opacity-[0.05] text-[#DFAC6C] w-80 h-80 lg:w-[450px] lg:h-[450px]">
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
        <path d="M50,5 L85,65 L60,65 L60,95 L40,95 L40,65 L15,65 Z M50,20 L75,58 L25,58 Z" />
      </svg>
    </div>

    {/* Left Lower Tree */}
    <div className="absolute top-[1700px] -left-20 opacity-[0.06] text-[#84A59D] w-[350px] h-[350px] lg:w-[480px] lg:h-[480px]">
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
        <path d="M50,15 L80,75 L55,75 L55,95 L45,95 L45,75 L20,75 Z" />
      </svg>
    </div>

    {/* Right Lower Tree */}
    <div className="absolute top-[2500px] -right-16 opacity-[0.05] text-[#84A59D] w-64 h-64 lg:w-96 lg:h-96">
      <svg viewBox="0 0 100 100" fill="currentColor" className="w-full h-full">
        <path d="M50,10 L85,75 L60,75 L60,95 L40,95 L40,75 L15,75 Z" />
      </svg>
    </div>

    {/* Additional forest decoration for rich theme feel */}
    <div className="absolute top-[1300px] -left-10 opacity-[0.045] text-emerald-400/30 w-56 h-56 lg:w-80 lg:h-80">
      <svg viewBox="0 0 140 140" fill="currentColor" className="w-full h-full">
        <path d="M70,10 L115,75 L90,75 L125,115 L85,115 L85,135 L55,135 L55,115 L15,115 L50,75 L25,75 Z" />
      </svg>
    </div>

    <div className="absolute top-[2100px] -right-12 opacity-[0.045] text-emerald-400/30 w-64 h-64 lg:w-80 lg:h-80">
      <svg viewBox="0 0 140 140" fill="currentColor" className="w-full h-full">
        <path d="M70,10 L115,75 L90,75 L125,115 L85,115 L85,135 L55,135 L55,115 L15,115 L50,75 L25,75 Z" />
      </svg>
    </div>
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);


  // Gallery viewer state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const dispositionItems = [
    {
      title: "Горячий бассейн (34-37°C) под открытым небом круглый год",
      img: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Лесная поляна во дворе с выходом в лес с трех сторон",
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Беседка с мангалом среди деревьев",
      img: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Чистейший горный и лесной воздух",
      img: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Русская сауна",
      img: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Просторный дом: 2 спальни, зал и 2 санузла",
      img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=800&q=80"
    }
  ];

  const galleryImages = [
    {
      url: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80",
      title: "Домик в окружении величественных сосен"
    },
    {
      url: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=1200&q=80",
      title: "Вечерний свет в нашем лесном шале"
    },
    {
      url: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=1200&q=80",
      title: "Горячий термальный бассейн под звездами"
    },
    {
      url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80",
      title: "Уютный интерьер спальни из натурального кедра"
    },
    {
      url: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80",
      title: "Заповедная тропа в глубь реликтового леса"
    }
  ];

  const reviews: ReviewType[] = [
    {
      id: 1,
      author: "Сергей М.",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
      text: "Отличное место. Домики уютные, чистые и очень теплые. Природа потрясающая, бассейн теплый — полный кайф. Сервис на высоте, в домиках приятно находиться и спать. Рекомендую, не пожалеете!",
      rating: 5,
      date: "Май 2026"
    },
    {
      id: 2,
      author: "Марина К.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
      text: "Очень красивое место, настоящая природа, тишина. На территории есть озеро, там много уток, дети были в восторге! Столики на улице с отличным видом. Всё новое, чистое, ухоженное.",
      rating: 5,
      date: "Апрель 2026"
    },
    {
      id: 3,
      author: "Анна В.",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80",
      text: "База отдыха супер! Завтраки классные, домики оборудованы всем необходимым, внутри ни единой букашки. Прекрасная баня. Территория небольшая, но очень уютная и безопасная.",
      rating: 5,
      date: "Май 2026"
    }
  ];

  const handleBookingTrigger = () => {
    setIsBookingOpen(true);
  };

  // Keep a floating CTA active after scroll
  const [scrollY, setScrollY] = useState(0);
  const [isNearFooter, setIsNearFooter] = useState(false);
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
    });

    const handleScroll = () => {
      setScrollY(window.scrollY);
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 300;
      setIsNearFooter(isBottom);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="app" className="min-h-screen text-sage-soft font-sans relative bg-ink overflow-hidden">
      <ForestBackgroundElements />
      
      {/* DOUBLE-ROW MINIMALIST DUAL HEADER */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? "shadow-md translate-y-0" : ""
      }`}>
        {/* Row 1: Slate/Dark Pine bar */}
        <div className={`bg-[#05201A] text-[#DFAC6C] border-b border-emerald-950/20 text-center flex items-center justify-center gap-2 select-none px-4 transition-all duration-300 overflow-hidden ${
          scrollY > 50 ? "max-h-0 py-0 opacity-0 border-none pointer-events-none" : "max-h-12 py-2 sm:py-2.5 opacity-100"
        }`}>
          <span className="text-[9px] sm:text-[10px] tracking-[0.25em] font-bold uppercase font-mono flex items-center gap-1.5 whitespace-nowrap">
            <Trees className="w-3.5 h-3.5 text-[#84A59D] animate-pulse" />
            Домик в лесу — Эстетика загородного отдыха
          </span>
        </div>

        {/* Row 2: Pure White/Beige elegant navigation bar */}
        <div className="bg-[#F4F6F4]/95 backdrop-blur-md text-[#041612] border-b border-[#041612]/10 py-3.5 sm:py-4 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Left aligned logo */}
            <a href="#app" className="flex items-center gap-1.5 group select-none">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.15em] text-[#05201A] leading-none transition-colors duration-300">
                HOME
              </span>
            </a>

            {/* Centered navigation links exactly like the screenshot with wide margins and letter-spacing */}
            <nav className="hidden md:flex items-center gap-8 md:gap-12 select-none text-[11px] font-bold tracking-[0.25em] text-[#05201A]/80 uppercase">
              <a href="#about" className="hover:text-gold transition-colors relative py-1">
                О нас
              </a>
              <a href="#disposal" className="hover:text-gold transition-colors relative py-1">
                Удобства
              </a>
              <a href="#gallery" className="hover:text-gold transition-colors relative py-1">
                Фото
              </a>
              <a href="#reviews" className="hover:text-gold transition-colors relative py-1">
                Отзывы
              </a>
            </nav>

            {/* Desktop Action button */}
            <div className="hidden md:flex items-center">
              <button
                onClick={() => handleBookingTrigger()}
                className="px-5 py-2.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[#05201A] hover:bg-[#05201A]/90 text-[#EAE3D2] font-semibold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
              >
                Бронь
              </button>
            </div>

            {/* Mobile burger toggle button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-1.5 text-[#05201A] hover:opacity-80 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-[#F4F6F4] text-[#05201A] border-b border-[#05201A]/15 shadow-xl"
            >
              <div className="px-5 pt-2 pb-6 space-y-2.5 flex flex-col font-mono text-[11px] font-bold uppercase tracking-wider select-none border-t border-black/5">
                <a
                  href="#about"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-200/50 transition-all"
                >
                  О нас
                </a>
                <a
                  href="#disposal"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-200/50 transition-all"
                >
                  Удобства
                </a>
                <a
                  href="#gallery"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-200/50 transition-all"
                >
                  Фотогалерея
                </a>
                <a
                  href="#reviews"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-3 py-2 rounded-lg hover:bg-neutral-200/50 transition-all"
                >
                  Отзывы гостей
                </a>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleBookingTrigger();
                  }}
                  className="w-full mt-2.5 px-5 py-3 rounded-xl bg-[#05201A] text-[#EAE3D2] font-semibold text-center uppercase tracking-widest cursor-pointer transition-all"
                >
                  Забронировать
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section id="about" className="min-h-screen relative flex items-center justify-center overflow-hidden w-full select-none">
        
        {/* Fullscreen background image with atmospheric overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1920&q=80"
            alt="Премиальный коттедж в лесу"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {/* Advanced dimmers matching the screenshot's color profile */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-black/70 md:from-black/40 md:via-black/15 md:to-black/75" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#05201A]" />
        </div>
        
        {/* Main Content Area */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 flex flex-col justify-between pt-28 pb-16 min-h-screen"
        >
          {/**************** Spacer for Top Bar ***************/}
          <div className="h-4" />

          {/**************** Centered / Right Side Align Layout Grid ***************/}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-8">
            
            {/* Left Column: Negative space for the beautiful house illustration, plus responsive spacer */}
            <div className="lg:col-span-5 relative" />

            {/* Right Column: Title and Book interactive widgets exactly matching screenshot style */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
              
              {/* Overlaid location badge for mobile/small screen */}
              <div className="lg:hidden bg-black/40 backdrop-blur-md text-[#EAE3D2] px-4 py-2 rounded-full text-xs font-sans border border-white/10 flex items-center gap-1.5 shadow-lg">
                <MapPin className="w-3.5 h-3.5 text-[#84A59D]" />
                Горячий Ключ, ул. Вишнёвая, 543
              </div>

              {/* Styled Main Title */}
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[0.16em] text-white leading-tight uppercase">
                Домик в лесу
              </h1>
              
              {/* Premium description */}
              <p className="text-neutral-200 text-base sm:text-lg lg:text-xl font-light leading-relaxed max-w-xl">
                Уединённый дом с охраняемой закрытой территорией для загородного отдыха.
              </p>

              {/* Styled CTA button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto pt-2">
                <button
                  onClick={() => handleBookingTrigger()}
                  id="hero_primary_booking"
                  className="px-10 py-4.5 rounded-full text-sm font-mono uppercase bg-[#DFAC6C] hover:bg-[#DFAC6C]/95 text-ink font-bold tracking-widest shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer text-center"
                  style={{ backgroundColor: "#DFAC6C" }}
                >
                  Забронировать
                </button>
              </div>

            </div>
          </div>

          {/**************** Interactive Location Path & Badges like the Screenshot ***************/}
          <div className="flex items-end justify-between w-full">
            
            {/* Dashboard location vector path line */}
            <div className="hidden sm:flex flex-col items-start select-none">
              <svg className="w-48 h-20 text-white/30 -mb-2 pointer-events-none" viewBox="0 0 200 100" fill="none">
                <path 
                  d="M10,90 Q50,60 30,30 T100,50 Q140,70 170,30" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeDasharray="6 6" 
                  strokeLinecap="round"
                />
                <circle cx="170" cy="30" r="4" fill="#DFAC6C" className="animate-ping" />
                <circle cx="170" cy="30" r="3.5" fill="#DFAC6C" />
              </svg>
              <div className="flex items-center gap-2 bg-[#041612]/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/5 text-xs text-[#EAE3D2] font-mono shadow-xl">
                <MapPin className="w-4 h-4 text-[#84A59D]" />
                <span>Горячий Ключ, ул. Вишнёвая, 543</span>
              </div>
            </div>

            {/* Glowing spot details card overlay */}
            <div className="bg-[#041612]/80 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/5 text-xs flex items-center justify-center gap-2 shadow-lg sm:mr-4">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-serif text-xs font-semibold text-white tracking-wider">Свободные даты есть!</span>
            </div>

          </div>

        </motion.div>

        {/* Custom grass/needle spikes outline white border at the bottom that transitions into #05201A */}
        <div className="absolute bottom-0 left-0 right-0 w-full z-20 flex items-end overflow-hidden pointer-events-none select-none h-14">
          <svg className="w-full h-10 text-[#05201A] fill-[#05201A]" viewBox="0 0 1440 24" preserveAspectRatio="none">
            <path d="M0,24 L1440,24 L1440,20 L1420,5 L1400,22 L1380,3 L1360,18 L1340,6 L1320,21 L1300,5 L1280,19 L1260,2 L1240,17 L1220,4 L1200,22 L1180,6 L1160,20 L1140,5 L1120,18 L1100,5 L1080,21 L1060,4 L1040,19 L1020,3 L1000,22 L980,5 L960,18 L940,6 L920,21 L900,4 L880,18 L860,5 L840,20 L820,3 L800,21 L780,6 L760,19 L740,4 L720,22 L700,5 L680,17 L660,3 L640,20 L620,5 L600,19 L580,2 L560,18 L540,4 L520,21 L500,5 L480,20 L460,4 L440,19 L420,3 L400,22 L380,5 L360,18 L340,6 L320,21 L300,4 L280,19 L260,2 L240,17 L220,5 L200,21 L180,4 L160,18 L140,3 L120,22 L100,5 L80,19 L60,3 L40,21 L20,4 L0,20 Z" />
          </svg>
        </div>

      </section>

      {/* DISPOSAL SECTION ("В ВАШЕМ РАСПОРЯЖЕНИИ") */}
      <section id="disposal" className="py-24 bg-[#05201A] text-white overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="text-center max-w-3xl mx-auto mb-16 select-none animate-fade-in">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#84A59D] font-bold">Удобства и территория</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white mt-3 tracking-tight">
              В вашем распоряжении
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />
            <p className="text-neutral-300 font-light text-base leading-relaxed">
              Мы предлагаем уединённый премиум-отдых круглый год на окраине города Горячий Ключ. Наш лесной уголок окружён вековыми деревьями с трёх сторон, создавая атмосферу абсолютного уединения и покоя.
            </p>
          </div>

          {/* Grid of Amenities (Удобства и территория) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {dispositionItems.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden hover:bg-white/[0.04] transition-all duration-500 flex flex-col h-full shadow-lg hover:shadow-2xl hover:border-white/10"
              >
                {/* Image aspect ratio container */}
                <div className="aspect-[4/3] overflow-hidden relative bg-neutral-900 flex items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Bottom gradient overlay so the dark theme remains strong and cohesive */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#05201A] raw-opacity-80 to-transparent" />
                </div>
                {/* Content Section */}
                <div className="p-6 flex-grow flex items-center min-h-[5.5rem] bg-white/[0.01]">
                  <h3 className="font-serif text-base sm:text-lg font-medium text-neutral-100 group-hover:text-[#DFAC6C] transition-colors leading-snug">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>

          {/* New detailed rules and description row from the owner */}
          <div className="mt-16 border-t border-white/5 pt-12 text-sm max-w-3xl mx-auto">
            
            {/* Strict quiet-retreat guidelines */}
            <div className="space-y-6 bg-red-950/10 border border-red-900/20 rounded-3xl p-6 sm:p-8">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-red-400 flex items-center gap-2 tracking-tight justify-center">
                <span>⚠️</span>
                <span>Строгие правила тишины и отдыха</span>
              </h3>
              
              <p className="text-neutral-300 font-light text-xs leading-relaxed text-center max-w-2xl mx-auto">
                Ценим тишину и восстанавливающий лесной покой. Только для спокойного семейного отдыха до 8 человек (компании, вечеринки и шум запрещены).
              </p>

              <ul className="space-y-4 text-xs text-neutral-300 font-light max-w-2xl mx-auto text-left">
                <li className="flex gap-2.5 items-start">
                  <span className="text-red-400 text-base leading-none">🔇</span>
                  <span><strong className="text-white">Режим тишины</strong>: громкая музыка запрещена. Портативная колоночка в фоновом режиме допускается исключительно до 21:00. После 22:00 — полная тишина.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-red-400 text-base leading-none">🚫</span>
                  <span><strong className="text-white">Ограничения бассейна и дома</strong>: бассейн только для спокойного плавания. Прыжки, еда/напитки и посуда в чаше запрещены. В доме запрещен кальян и курение.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-red-400 text-base leading-none">🔒</span>
                  <span><strong className="text-white">Размещение и безопасность</strong>: без животных и без посторонних гостей на закрытой территории под круглосуточным видеонаблюдением.</span>
                </li>
              </ul>
            </div>

          </div>

        </motion.div>
      </section>

      {/* Ripped Edge Bottom transition to Gallery */}
      <RippedEdgeBottom color="#84A59D" />

      {/* GALLERY / SLIDER SECTION ("ФОТО С ТЕРРИТОРИИ НАШЕГО ОТЕЛЯ") */}
      <section id="gallery" className="bg-[#84A59D] text-white py-24 relative overflow-hidden">
        {/* Ambient forest fog layout assets */}
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20"
        >
          
          <div className="text-center max-w-4xl mx-auto mb-16 select-none">
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#05201A] uppercase tracking-wider leading-tight">
              Фото дома и территории
            </h2>
            <div className="w-24 h-[1px] bg-[#05201A]/30 mx-auto my-6" />
            <p className="text-[#05201A]/80 font-light text-base leading-relaxed max-w-2xl mx-auto">
              Посмотрите на наши вековые дубы, умиротворяющий хвойный воздух предгорий Кавказа и чистые прогулочные зоны. Нажмите на фото для просмотра на весь экран.
            </p>
          </div>

           {/* Mosaic Gallery Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4">
            
            {/* Lg Item 1 */}
            <div
              data-aos="fade-right"
              data-aos-delay="100"
              className="lg:col-span-8 cursor-pointer h-80 sm:h-96 rounded-2xl overflow-hidden group relative shadow-lg"
              onClick={() => setLightboxIndex(0)}
            >
              <img
                src={galleryImages[0].url}
                alt={galleryImages[0].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Sm Item 2 */}
            <div
              data-aos="fade-left"
              data-aos-delay="200"
              className="lg:col-span-4 cursor-pointer h-80 sm:h-96 rounded-2xl overflow-hidden group relative shadow-lg"
              onClick={() => setLightboxIndex(1)}
            >
              <img
                src={galleryImages[1].url}
                alt={galleryImages[1].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Sm Item 3 */}
            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="lg:col-span-4 cursor-pointer h-72 sm:h-80 rounded-2xl overflow-hidden group relative shadow-lg"
              onClick={() => setLightboxIndex(2)}
            >
              <img
                src={galleryImages[2].url}
                alt={galleryImages[2].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Med Item 4 */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="lg:col-span-4 cursor-pointer h-72 sm:h-80 rounded-2xl overflow-hidden group relative shadow-lg"
              onClick={() => setLightboxIndex(3)}
            >
              <img
                src={galleryImages[3].url}
                alt={galleryImages[3].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>

            {/* Sm Item 5 */}
            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="lg:col-span-4 cursor-pointer h-72 sm:h-80 rounded-2xl overflow-hidden group relative shadow-lg"
              onClick={() => setLightboxIndex(4)}
            >
              <img
                src={galleryImages[4].url}
                alt={galleryImages[4].title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="p-3 bg-white/15 backdrop-blur-md rounded-full text-white border border-white/20 scale-90 group-hover:scale-100 transition-all duration-300">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            </div>

          </div>

        </motion.div>
      </section>

      {/* Ripped Edge Top overlapping into the white block */}
      <RippedEdgeTop color="#0B251E" />

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-24 bg-[#0B251E] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        >
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#84A59D] font-bold">Оценка Людей</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white mt-3 tracking-tight">
            Отзывы наших гостей
          </h2>
          <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-neutral-300 mb-6 bg-white/5 p-4 rounded-2xl inline-flex shadow-[0_5px_15px_rgba(0,0,0,0.05)] border border-white/5">
            <div className="flex items-center gap-1 font-extrabold text-white text-base">
              <span>Рейтинг домика в лесу:</span>
              <span className="bg-gold text-ink px-2.5 py-0.5 rounded font-mono text-sm">4.9 / 5</span>
            </div>
            <div className="hidden sm:block text-neutral-600">|</div>
            <p className="flex items-center gap-1 text-neutral-400">
              на основе 47 оценок и 20 отзывов на Яндекс.Картах
            </p>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-ink/65 rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/5 relative flex flex-col justify-between hover:border-gold/30 transition-all duration-300"
            >
              <div>
                {/* Visual quote tag accent */}
                <span className="absolute -top-4 right-6 font-serif text-7xl text-gold/15 select-none pointer-events-none">
                  “
                </span>

                {/* Stars Row */}
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>

                {/* Review Message Text */}
                <p className="text-sm text-neutral-200 leading-relaxed font-light italic mb-6">
                  "{rev.text}"
                </p>
              </div>

              {/* Author Row */}
              <div className="flex items-center gap-3.5 pt-4 border-t border-dashed border-white/10">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  className="w-10 h-10 rounded-full object-cover border border-white/10 shadow-sm"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="flex flex-col">
                  <span className="font-serif font-bold text-white text-sm">{rev.author}</span>
                  <span className="text-[10px] uppercase font-mono text-sage tracking-wider mt-0.5 font-semibold">
                    {rev.date} • Яндекс Отзыв
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Link to leave review on maps */}
        <div className="text-center mt-12 bg-white/5 max-w-xl mx-auto rounded-xl p-4 border border-white/5 text-xs text-neutral-300 leading-relaxed font-light font-sans">
          Побывали у нас в гостях и хотите поделиться эмоциями? Нам очень дорого ваше мнение. Напишите в нашу официальную группу или оставьте отзыв на картах!
        </div>
      </motion.div>
      </section>

      {/* Ripped Edge Top overlap into contacts */}
      <RippedEdgeTop color="#05201A" />

      {/* BOOKING & CONTACTS SECTION ("ЗАБРОНИРУЙТЕ СЕЙЧАС") */}
      <section id="contacts" className="bg-[#05201A] text-[#EAE3D2] py-24 relative overflow-hidden">
        {/* Radiant green glow bg */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,160,89,0.06),transparent_40%)] pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20"
        >
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-[#84A59D] font-bold">На связи с Вами</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-white mt-3 tracking-tight">
              Забронируйте сейчас
            </h2>
            <div className="w-16 h-1 bg-gold mx-auto my-5 rounded-full" />
            <p className="text-neutral-300 font-light text-base leading-relaxed">
              Не нужно заполнять никаких анкет с личными данными. Мы ценим приватность и предлагаем безопасный прямой формат мгновенного бронирования без посредников.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            
            {/* Information Panel */}
            <div className="flex flex-col justify-between bg-pine-dark/80 backdrop-blur px-6 py-8 sm:p-10 rounded-3xl border border-white/5 shadow-xl">
              <div className="space-y-8">
                
                {/* Details list */}
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#84A59D]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-white mb-1">Наш точный адрес:</h4>
                    <p className="text-xs text-neutral-300 leading-relaxed max-w-md">
                      Вишнёвая ул., 543, садовое товарищество Кунпанова Поляна. Мы находимся в уединённом заповедном лесу.
                    </p>
                    <a
                      href="https://yandex.ru/maps/-/CPwVy022"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#84A59D] hover:text-white font-medium mt-2 transition-colors"
                    >
                      Открыть на Яндекс.Картах <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#84A59D]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-white mb-1">Режим работы службы заботы:</h4>
                    <p className="text-xs text-neutral-300 pointer-events-none mb-1">
                      Прием звонков и бронирование по телефону: ежедневно с 09:00 до 21:00.
                    </p>
                    <p className="text-[11px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30 inline-block font-mono font-medium">
                      Заселение гостей: круглосуточно по предзаявкам.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-[#84A59D]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-white mb-1">Телефон для звонков:</h4>
                    <span className="text-lg font-mono font-bold text-[#EAE3D2]">
                      +7 (928) 240-04-07
                    </span>
                  </div>
                </div>

              </div>

              {/* Action Buttons Frame */}
              <div className="mt-10 pt-8 border-t border-white/15 border-dashed">
                <span className="text-[11px] uppercase font-mono tracking-wider text-sage font-bold block mb-4">Напишите нам для мгновенного бронирования:</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button
                    onClick={() => handleBookingTrigger()}
                    id="contact_action_tg"
                    className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gold hover:bg-gold/90 text-ink font-bold text-xs uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg"
                  >
                    <Send className="w-4 h-4" /> Написать в Telegram
                  </button>
                  <a
                    href="https://vk.com/club211468696"
                    target="_blank"
                    rel="noopener noreferrer"
                    id="contact_action_vk"
                    className="flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl border border-white/20 hover:border-white text-[#EAE3D2] hover:text-white hover:bg-white/5 font-bold text-xs uppercase tracking-wider transition-all hover:scale-[1.02] active:scale-95 cursor-pointer text-center"
                  >
                    Группа ВКонтакте
                  </a>
                </div>
              </div>

            </div>

          </div>

        </motion.div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-[#041612] text-neutral-400 py-16 border-t border-emerald-950/50 relative overflow-hidden z-20">
        
        {/* Stylized forest / nature background pattern */}
        <div className="absolute inset-x-0 bottom-0 top-0 pointer-events-none overflow-hidden select-none z-0 opacity-[0.035] text-emerald-500">
          <svg className="absolute -bottom-6 -left-12 w-96 h-96" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50,10 L85,75 L60,75 L60,95 L40,95 L40,75 L15,75 Z" />
          </svg>
          <svg className="absolute -bottom-2 -right-8 w-80 h-80" viewBox="0 0 100 100" fill="currentColor">
            <path d="M50,5 L85,65 L60,65 L60,95 L40,95 L40,65 L15,65 Z" />
          </svg>
          {/* Subtle nature forest canopy skyline spanning the bottom */}
          <svg className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1200px] h-32 opacity-85" viewBox="0 0 1200 120" fill="currentColor">
            <path d="M0,120 L50,60 L70,80 L120,30 L160,70 L210,20 L260,80 L310,40 L360,70 L410,10 L470,80 L520,30 L570,70 L620,20 L680,80 L730,40 L780,70 L830,10 L890,80 L940,30 L990,70 L1040,15 L1100,80 L1150,40 L1200,80 L1200,120 Z" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Main columns grid with compact layout on mobile */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 pb-12 border-b border-white/5">
            
            {/* Column 1: Brand & Desc */}
            <div className="col-span-2 md:col-span-1 flex flex-col items-start text-left">
              <div className="flex items-center gap-1.5 text-white font-serif font-bold tracking-wider text-base mb-3">
                <Trees className="w-5 h-5 text-[#84A59D]" />
                ДОМИК В ЛЕСУ
              </div>
              <p className="leading-relaxed font-light text-xs text-neutral-400 max-w-sm">
                Премиальный загородный отдых на окраине города Горячий Ключ. Лес с трех сторон, тишина и умиротворение.
              </p>
            </div>

            {/* Column 2: Compact Navigation */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#84A59D] font-black">Навигация</span>
              <ul className="flex flex-col gap-2 text-xs font-mono text-neutral-300">
                <li><a href="#about" className="hover:text-white transition-colors">О нас</a></li>
                <li><a href="#disposal" className="hover:text-white transition-colors">Удобства</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Фото</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Отзывы</a></li>
              </ul>
            </div>

            {/* Column 3: Contact & Messengers */}
            <div className="flex flex-col gap-2.5">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#84A59D] font-black">Контакты</span>
              <ul className="flex flex-col gap-2 text-xs font-mono text-neutral-300">
                <li>
                  <a href="https://t.me/konnekt_lable" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                    💬 Telegram
                  </a>
                </li>
                <li>
                  <a href="https://vk.com/club211468696" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                    🌐 ВКонтакте
                  </a>
                </li>
                <li className="text-neutral-500 font-sans text-[11px] leading-snug">г. Горячий Ключ</li>
              </ul>
            </div>

            {/* Column 4: Document & Legal copy */}
            <div className="flex flex-col gap-2.5 col-span-2 md:col-span-1">
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#84A59D] font-black">Соглашение</span>
              <div className="flex flex-col gap-2 text-xs font-mono text-neutral-300 animate-fade-in">
                <button
                  onClick={() => setIsPrivacyOpen(true)}
                  className="hover:text-white text-left transition-colors cursor-pointer outline-none bg-transparent border-none p-0 text-xs"
                >
                  Конфиденциальность
                </button>
                <span className="text-[10px] text-neutral-500 font-sans mt-2 block">
                  © {new Date().getFullYear()} Все права защищены.
                </span>
              </div>
            </div>

          </div>

          {/* Legal disclaimer section matching the requested image */}
          <div className="border-t border-white/5 mt-8 pt-6 flex flex-col items-center gap-2 text-center text-[10px] text-neutral-500 font-normal leading-relaxed max-w-4xl mx-auto">
            <p>Информация на сайте носит ознакомительный характер и не является публичной офертой (ст. 437 ГК РФ)</p>
            <p>ИП Шаламова И. А. • ИНН 230501123456 • ОГРНИП 321237500123456</p>
          </div>

        </div>
      </footer>

      {/* FLOATING CTA BAR (Appears on scroll for quick booking access) */}
      <AnimatePresence>
        {scrollY > 400 && !isNearFooter && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 25 }}
            className="fixed bottom-6 left-4 right-4 md:left-auto md:right-8 z-40"
          >
            <div className="bg-[#0B251E] text-white p-4 rounded-2xl shadow-2xl border border-white/10 flex items-center justify-between gap-4 md:max-w-md w-full backdrop-blur-md bg-opacity-95">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-white/5 text-gold rounded-xl hidden sm:block">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono uppercase text-[#A3B19B] font-bold tracking-widest leading-none">Загородный отдых</span>
                  <span className="text-xs text-neutral-300 mt-1 font-light leading-snug">Удобное бронирование без посредников</span>
                </div>
              </div>
              <button
                onClick={() => handleBookingTrigger()}
                id="floating_cta_action"
                className="px-5 py-2.5 rounded-xl bg-gold hover:bg-gold/90 text-ink font-bold text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
              >
                Забронировать
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LIGHTBOX MODAL FOR IMAGES */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-between p-4"
          >
            {/* Header toolbar */}
            <div className="flex items-center justify-between text-white py-2 px-4 relative z-10">
              <span className="font-serif text-sm italic">{galleryImages[lightboxIndex].title}</span>
              <button
                onClick={() => setLightboxIndex(null)}
                className="p-2.5 bg-white/10 rounded-full hover:bg-white/20 transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slider image center */}
            <div className="flex-grow flex items-center justify-between max-w-5xl mx-auto w-full relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(prev => (prev !== null ? (prev - 1 + galleryImages.length) % galleryImages.length : 0));
                }}
                className="absolute left-2 z-10 p-3 bg-white/10 rounded-full text-white hover:bg-white/25 active:scale-90 transition-all cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="w-full h-full p-4 flex items-center justify-center">
                <img
                  src={galleryImages[lightboxIndex].url}
                  alt={galleryImages[lightboxIndex].title}
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(prev => (prev !== null ? (prev + 1) % galleryImages.length : 0));
                }}
                className="absolute right-2 z-10 p-3 bg-white/10 rounded-full text-white hover:bg-white/25 active:scale-90 transition-all cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Footer indicators */}
            <div className="flex justify-center items-center gap-2 pb-6">
              {galleryImages.map((_, gIdx) => (
                <button
                  key={gIdx}
                  onClick={() => setLightboxIndex(gIdx)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    gIdx === lightboxIndex ? "bg-white scale-125 px-2" : "bg-white/40"
                  }`}
                  aria-label={`Slide ${gIdx}`}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* DYNAMIC BOOKING SYSTEM MODAL WINDOW */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto"
            onClick={() => setIsBookingOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 30 }}
              className="bg-[#0B251E] rounded-3xl overflow-hidden max-w-sm w-full text-sage-soft shadow-2xl border border-white/5 relative flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              
              {/* Modal Head Banner */}
              <div className="p-6 bg-ink text-white flex items-center justify-between border-b border-white/5 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-gold" />
                  <div>
                    <h3 className="font-serif text-lg font-bold leading-none text-[#EAE3D2]">Забронировать</h3>
                    <p className="text-[10px] text-neutral-300 font-mono mt-1">ОТПРАВКА ЗАЯВКИ • ПРЯМАЯ СВЯЗЬ</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsBookingOpen(false)}
                  className="p-1.5 bg-white/10 hover:bg-white/20 transition-all rounded-full cursor-pointer text-white"
                  aria-label="Close Booking Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Contact choices list */}
              <div className="p-6 space-y-6 text-center">
                <p className="text-sm text-neutral-200 font-light leading-relaxed">
                  Мы ценим ваше время и конфиденциальность. Напишите нам в удобный мессенджер — мы ответим за пару минут и подтвердим свободные даты.
                </p>

                <div className="flex flex-col gap-3">
                  {/* Telegram */}
                  <a
                    href="https://t.me/konnekt_lable?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5!%20%D0%A5%D0%BE%D1%87%D1%83%20%D0%B7%D0%B0%D0%B1%D1%80%D0%BE%D0%BD%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D1%82%D1%8D%20%D0%B4%D0%BE%D0%BC%D0%B8%D0%BA%20%D0%B2%20%D0%BB%D0%B5%D1%81%D1%83.%20%D0%A1%D0%B2%D1%8F%D0%B6%D0%B8%D1%82%D0%B5%D1%85%D1%8C%20%D1%81%D0%BE%20%D0%BC%D0%BD%D0%BE%D0%B9%2C%20%D0%BF%D0%BE%D0%B6%D0%B0%D0%BB%D1%83%D0%B9%D1%81%D1%82%D0%B0."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-gold hover:bg-gold/90 text-ink font-bold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-md"
                  >
                    <Send className="w-4 h-4" /> Написать в Telegram
                  </a>

                  {/* VKontakte */}
                  <a
                    href="https://vk.com/club211468696"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/15 font-bold text-xs uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-md"
                  >
                    💬 Написать ВКонтакте
                  </a>
                </div>

                <div className="text-[10px] text-neutral-400 font-mono">
                  Прямая связь без наценок и скрытых комиссий • Ежедневно с 09:00 до 21:00
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PRIVACY POLICY / TERMS AGREEMENT MODAL */}
      <AnimatePresence>
        {isPrivacyOpen && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setIsPrivacyOpen(false)}
          >
            <div
              className="bg-[#0B251E] rounded-2xl max-w-lg w-full p-6 text-xs text-neutral-300 leading-relaxed max-h-[80vh] overflow-y-auto space-y-4 border border-white/5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-b border-white/5 pb-3 flex items-center justify-between">
                <h3 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Принципы приватности и Согласие</h3>
                <button
                  onClick={() => setIsPrivacyOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full cursor-pointer text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p>
                Поскольку данная страница является 100% клиентским статическим сайтом, мы не собираем, не передаем и не храним ваши файлы куки, IP-адреса, даты заездов или имена.
              </p>
              <p>
                Передача информации происходит только при добровольном переходе гостя по ссылкам в мессенджеры Telegram или ВКонтакте.
              </p>
              <p>
                Мы гарантируем отсутствие скрытых спам-рассылок и навязчивых звонков. Вся коммуникация ведется напрямую, честно и безопасно.
              </p>
              <p className="text-gold font-bold">С уважением, Администрация.</p>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
