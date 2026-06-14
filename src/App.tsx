import React, { useState } from "react";
import { TRANSLATIONS } from "./data";
import { Language } from "./types";

// Import Modular Components
import MapSection from "./components/MapSection";
import BookingSection from "./components/BookingSection";
import FreightSection from "./components/FreightSection";
import SchedulesSection from "./components/SchedulesSection";
import SupportChat from "./components/SupportChat";
import CareersSection from "./components/CareersSection";
import MediaSection from "./components/MediaSection";
import CustomerPortal from "./components/CustomerPortal";

// Icons
import {
  Train,
  Map,
  Compass,
  Calendar,
  Briefcase,
  HelpCircle,
  Newspaper,
  User,
  Trees,
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  Send,
  Building,
  CheckCircle2
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<Language>("FR");
  const t = TRANSLATIONS[lang];

  // Active Main View Tab Management
  const [activeTab, setActiveTab] = useState<
    "about" | "travelers" | "freight" | "network" | "schedules" | "careers" | "sustainability" | "client" | "media"
  >("travelers");

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // General Contact Form States
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName && contactEmail && contactMsg) {
      setContactSent(true);
      setTimeout(() => {
        setContactName("");
        setContactEmail("");
        setContactMsg("");
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-[#020817] text-[#e5e7eb] flex flex-col font-sans relative overflow-x-hidden selection:bg-sobama-orange selection:text-white">
      
      {/* BACKGROUND GRAPHIC ORNAMENT - IMMERSIVE UI THEME COGNIZANT */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,#003366_0%,transparent_50%)] opacity-40"></div>
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,#2E7D32_0%,transparent_50%)] opacity-35"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      {/* TOP INSTITUTIONAL NAVIGATION BAR BAR */}
      <nav className="sticky top-0 z-50 bg-[#0c0d14]/90 backdrop-blur-md border-b border-white/5 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo and Slogan block */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-sobama-blue-dark via-sobama-blue to-sobama-orange flex items-center justify-center border border-white/10 shadow-md">
                <Train className="text-white w-6 h-6 transform -rotate-12" />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-black text-xl tracking-wider text-white">SOBAMA</span>
                  <span className="text-[9px] px-2 py-0.5 rounded-full font-bold bg-[#0E6B3E]/15 text-emerald-400 font-mono tracking-wide uppercase">
                    GABON
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 font-mono hidden sm:block">
                  {t.slogan}
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden xl:flex items-center gap-1">
              {[
                { id: "travelers", label: t.navTravelers, icon: Train },
                { id: "freight", label: t.navFreight, icon: Compass },
                { id: "network", label: t.navNetwork, icon: Map },
                { id: "schedules", label: t.viewSchedules, icon: Clock },
                { id: "about", label: t.navAbout, icon: Building },
                { id: "sustainability", label: t.navSustainability, icon: Trees },
                { id: "careers", label: t.navCareers, icon: Briefcase },
                { id: "client", label: "Espace Client", icon: User },
                { id: "media", label: t.navMedia, icon: Newspaper }
              ].map((item) => {
                const Icon = item.icon;
                const isAct = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`text-xs font-semibold px-3 py-2 rounded-lg transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                      isAct
                        ? "bg-gradient-to-r from-sobama-blue to-sobama-blue-light text-white shadow"
                        : "text-gray-400 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Right side Language selectors */}
            <div className="hidden xl:flex items-center gap-2 border-l border-white/10 pl-6">
              <button
                onClick={() => setLang("FR")}
                className={`text-xs font-bold font-mono px-2 py-1 rounded transition-colors ${
                  lang === "FR" ? "bg-sobama-orange text-white" : "text-gray-500 hover:text-white"
                }`}
              >
                FR
              </button>
              <button
                onClick={() => setLang("EN")}
                className={`text-xs font-bold font-mono px-2 py-1 rounded transition-colors ${
                  lang === "EN" ? "bg-sobama-orange text-white" : "text-gray-500 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            {/* Mobile Responsive Menu button */}
            <div className="xl:hidden flex items-center gap-3">
              <button
                onClick={() => setLang(lang === "FR" ? "EN" : "FR")}
                className="text-xs font-bold font-mono px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white"
              >
                {lang}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-400 hover:text-white"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU INTERFACE CARD */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0c0d14] border-t border-white/5 py-4 px-4 space-y-2 animate-scale-up shadow-2xl">
            {[
              { id: "travelers", label: t.navTravelers, icon: Train },
              { id: "freight", label: t.navFreight, icon: Compass },
              { id: "network", label: t.navNetwork, icon: Map },
              { id: "schedules", label: t.viewSchedules, icon: Clock },
              { id: "about", label: t.navAbout, icon: Building },
              { id: "sustainability", label: t.navSustainability, icon: Trees },
              { id: "careers", label: t.navCareers, icon: Briefcase },
              { id: "client", label: "Espace Client", icon: User },
              { id: "media", label: t.navMedia, icon: Newspaper }
            ].map((item) => {
              const Icon = item.icon;
              const isAct = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left text-sm font-semibold p-3 rounded-xl flex items-center gap-3 transition-all ${
                    isAct ? "bg-sobama-blue text-white" : "text-gray-400 hover:text-white bg-[#14151e]/40"
                  }`}
                >
                  <Icon className="w-4.5 h-4.5 text-sobama-orange" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </nav>

      {/* HERO SECTION / IMMERSIVE BRAND INTRO */}
      <header className="relative bg-[#0d0e15] py-20 px-4 sm:px-6 lg:px-8 border-b border-white/5 overflow-hidden">
        
        {/* Abstract vector rail grid layout pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#11131e_1px,transparent_1px),linear-gradient(to_bottom,#11131e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F58220]/10 border border-[#F58220]/30 text-sobama-orange px-3.5 py-1.5 rounded-full text-xs font-bold font-mono tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 animate-spin-slow" />
              {lang === "FR" ? "Émergence & Logistique" : "Gabon Emergence Strategy"}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-none">
              {lang === "FR" ? (
                <>
                  Bienvenue sur le <br className="hidden sm:inline" />
                  <span className="text-gradient bg-gradient-to-r from-sobama-blue-light via-[#3b82f6] to-sobama-orange bg-clip-text text-transparent font-extrabold pr-2">
                    Portail Officiel
                  </span> <br />
                  de la SOBAMA
                </>
              ) : (
                <>
                  Official Portal <br />
                  of the{" "}
                  <span className="text-gradient bg-gradient-to-r from-sobama-blue-light via-[#3b82f6] to-sobama-orange bg-clip-text text-transparent font-extrabold pr-2">
                    SOBAMA
                  </span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-gray-300 max-w-xl leading-relaxed">
              {t.heroSubtitle}
            </p>

            {/* Main Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-3">
              <button
                onClick={() => {
                  setActiveTab("travelers");
                  const el = document.getElementById("department-console");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-sobama-blue hover:bg-sobama-blue-light text-white px-6 py-3.5 rounded-xl text-sm font-bold tracking-wide transition-all shadow-lg flex items-center gap-2 cursor-pointer"
              >
                <Train className="w-4 h-4 text-sobama-orange" />
                {t.bookBilletBtn}
              </button>

              <button
                onClick={() => {
                  setActiveTab("freight");
                  const el = document.getElementById("department-console");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-6 py-3.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 cursor-pointer"
              >
                <Compass className="w-4 h-4 text-sobama-orange" />
                {t.trackExpedition}
              </button>
            </div>

            {/* Micro Stats highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/5 max-w-3xl">
              <div className="space-y-1">
                <span className="text-2xl font-mono font-bold text-white block">648 km</span>
                <span className="text-[10px] uppercase text-gray-500 font-mono font-semibold tracking-wider">
                  {lang === "FR" ? "Voie Unique Standard" : "Railway Track"}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-mono font-bold text-sobama-orange block">8</span>
                <span className="text-[10px] uppercase text-gray-500 font-mono font-semibold tracking-wider">
                  {lang === "FR" ? "Gares Desservies" : "Main Terminals"}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-mono font-bold text-emerald-400 block">-85 %</span>
                <span className="text-[10px] uppercase text-gray-500 font-mono font-semibold tracking-wider">
                  {lang === "FR" ? "Émissions Carbone" : "CO2 Reductions"}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl font-mono font-bold text-white block">96.8 %</span>
                <span className="text-[10px] uppercase text-gray-500 font-mono font-semibold tracking-wider">
                  {lang === "FR" ? "Ponctualité Rames" : "Adherence Rate"}
                </span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Cockpit */}
          <div className="lg:col-span-5 relative hidden lg:block">
            {/* Elegant dark illustration of a futuristic bullet train cabin */}
            <div className="bg-[#12131b] aspect-square rounded-full border border-white/5 relative flex items-center justify-center p-8 overflow-hidden shadow-2xl">
              
              {/* Radial speed circle lines */}
              <div className="absolute inset-0 border border-dashed border-white/5 rounded-full scale-75 animate-spin-slow" />
              <div className="absolute inset-0 border border-white/5 rounded-full scale-50" />

              {/* Central train SVG schematic */}
              <svg viewBox="0 0 200 200" className="w-64 h-64 relative z-10" xmlns="http://www.w3.org/2000/svg">
                {/* Rails schema line */}
                <line x1="10" y1="170" x2="190" y2="170" stroke="#F58220" strokeWidth="4" />
                <line x1="10" y1="170" x2="190" y2="170" stroke="#ffffff" strokeWidth="4" strokeDasharray="2 10" opacity="0.6" />

                {/* Sleek Bullet Train facing front */}
                {/* Windshield */}
                <path d="M60,110 L140,110 L130,80 L70,80 Z" fill="#0A3C7E" opacity="0.9" />
                {/* Cabin chassis */}
                <path d="M50,150 L150,150 L140,110 L60,110 Z" fill="#e5e7eb" />
                <path d="M50,150 L150,150 L140,165 L60,165 Z" fill="#0E6B3E" />
                {/* Windows reflections */}
                <path d="M72,85 L128,85 L122,105 L78,105 Z" fill="#60a5fa" opacity="0.4" />
                {/* Headlights */}
                <circle cx="70" cy="135" r="7" fill="#fef08a" className="animate-pulse" />
                <circle cx="130" cy="135" r="7" fill="#fef08a" className="animate-pulse" />
                {/* Logo badge on train */}
                <polygon points="100,120 108,135 92,135" fill="#F58220" />
              </svg>

              {/* Atmospheric overlay text info */}
              <div className="absolute bottom-6 bg-[#161720]/90 border border-white/10 p-3 rounded-xl text-left shadow-lg text-[10px] font-mono leading-tight max-w-[200px]">
                <span className="text-[#0E6B3E] font-bold block">● SYSTÈME DE TRACTION</span>
                <span className="text-white">Locomotive Diesel-Électrique CC72000</span>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* QUICK QUICK BAR SEARCH CONTAINER (Travellers / Fret) */}
      <div className="bg-[#0b0c10] py-6 px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto -mt-12 bg-[#12131a] rounded-2xl border border-white/10 shadow-2xl p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          
          <div className="flex gap-3 items-center">
            <div className="w-9 h-9 rounded-lg bg-sobama-orange/15 flex items-center justify-center text-sobama-orange shrink-0">
              ⚡
            </div>
            <div>
              <span className="text-white text-xs font-bold block">
                {lang === "FR" ? "Accès Console" : "Console Dashboard"}
              </span>
              <span className="text-[10px] text-gray-500 font-mono block">
                {lang === "FR" ? "Régulation du Transgabonais" : "Realtime route controls"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:col-span-2 sm:justify-end">
            <button
              onClick={() => {
                setActiveTab("travelers");
                const el = document.getElementById("department-console");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-xs bg-[#181923] hover:bg-white/5 text-gray-200 px-4 py-2.5 rounded-lg border border-white/5 transition-all font-semibold cursor-pointer"
            >
              🚇 {lang === "FR" ? "Réservation Voyageur" : "Passenger Tickets"}
            </button>

            <button
              onClick={() => {
                setActiveTab("freight");
                const el = document.getElementById("department-console");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-xs bg-[#181923] hover:bg-white/5 text-gray-200 px-4 py-2.5 rounded-lg border border-white/5 transition-all font-semibold cursor-pointer"
            >
              🪵 {lang === "FR" ? "Suivi Fret Minier/Bois" : "Heavy Freight Tracking"}
            </button>

            <button
              onClick={() => {
                setActiveTab("network");
                const el = document.getElementById("department-console");
                el?.scrollIntoView({ behavior: "smooth" });
              }}
              className="text-xs bg-[#181923] hover:bg-white/5 text-gray-200 px-4 py-2.5 rounded-lg border border-white/5 transition-all font-semibold cursor-pointer"
            >
              🗺️ {lang === "FR" ? "Carte du Réseau" : "Railway Map"}
            </button>
          </div>

        </div>
      </div>

      {/* DEPARTMENTAL CONSOLE ACTIVE ZONE CONTAINER */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16" id="department-console">
        
        {/* Navigation Category Sidebar Indicators */}
        <div className="flex flex-wrap justify-center gap-2 pb-2">
          {[
            { id: "travelers", label: t.navTravelers, activeClr: "border-sobama-orange text-white bg-white/5" },
            { id: "freight", label: t.navFreight, activeClr: "border-sobama-orange text-white bg-white/5" },
            { id: "network", label: t.navNetwork, activeClr: "border-sobama-blue-light text-white bg-white/5" },
            { id: "schedules", label: t.viewSchedules, activeClr: "border-sobama-blue-light text-white bg-white/5" },
            { id: "about", label: t.navAbout, activeClr: "border-sobama-blue-light text-white bg-white/5" },
            { id: "sustainability", label: t.navSustainability, activeClr: "border-emerald-500 text-white bg-white/5" },
            { id: "careers", label: t.navCareers, activeClr: "border-sobama-green text-white bg-white/5" },
            { id: "client", label: "Espace Client", activeClr: "border-sobama-orange text-white bg-white/5" },
            { id: "media", label: t.navMedia, activeClr: "border-white/20 text-white bg-white/5" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                activeTab === tab.id
                  ? tab.activeClr
                  : "border-white/5 bg-[#14151e]/40 text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* CONTROLLER SWITCHCASE FOR RENDERING SUBSECTIONS */}
        <div className="transition-all duration-300">
          
          {/* ABOUT US TAB */}
          {activeTab === "about" && (
            <div className="space-y-12 animate-fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <span className="text-xs font-mono text-sobama-orange font-bold uppercase block tracking-wider">
                    {t.brandName} — {t.navAbout}
                  </span>
                  <h3 className="text-3xl font-display font-medium text-white tracking-tight leading-tight">
                    {t.aboutTitle}
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    {t.aboutText1}
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {t.aboutText2}
                  </p>

                  <div className="bg-[#12131a] p-5 rounded-2xl border border-white/5">
                    <span className="text-[#0E6B3E] font-semibold text-xs font-mono block mb-2">
                      {t.missionTitle}
                    </span>
                    <p className="text-xs text-gray-300 italic leading-relaxed">
                      "{t.missionDesc}"
                    </p>
                  </div>
                </div>

                {/* Info Graphic representation of the network */}
                <div className="bg-[#12131a] p-6 sm:p-8 rounded-2xl border border-white/5 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-sobama-orange/15 border border-sobama-orange/30 flex items-center justify-center mx-auto text-sobama-orange text-lg">
                    🛡️
                  </div>
                  <h4 className="text-lg font-bold text-white">L'Engagement Qualité SOBAMA</h4>
                  <p className="text-xs text-gray-400 max-w-sm mx-auto">
                    Nos équipes déploient des diagnostics continus par ultrasons le long des voies ferrées pour surveiller les contraintes structurelles et assurer la sécurité absolue des trains circulant sous climat chaud équatorial.
                  </p>
                  <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5 text-xs">
                    <div className="space-y-1">
                      <span className="text-xl font-mono font-bold text-white block">100%</span>
                      <span className="text-[9px] uppercase text-gray-500 font-mono">Voies Sécurisées</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xl font-mono font-bold text-white block">24h/7</span>
                      <span className="text-[9px] uppercase text-gray-500 font-mono">Poste de contrôle</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-xl font-mono font-bold text-white block">0</span>
                      <span className="text-[9px] uppercase text-gray-500 font-mono">Incident majeur</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Corporate Strategic Pillars Grid */}
              <div className="space-y-4">
                <h4 className="text-center font-display font-medium text-white text-2xl tracking-tight">
                  {t.piliersTitle}
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pi 1 */}
                  <div className="p-6 bg-[#12131a] rounded-2xl border border-white/5 text-center space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-sobama-blue/15 border border-sobama-blue/30 text-sobama-blue-light flex items-center justify-center mx-auto text-sm">
                      🔒
                    </div>
                    <h5 className="font-bold text-white text-base">{t.pilierSafety}</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">{t.pilierSafetyDesc}</p>
                  </div>

                  {/* Pi 2 */}
                  <div className="p-6 bg-[#12131a] rounded-2xl border border-white/5 text-center space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-950/20 border border-orange-900/30 text-sobama-orange flex items-center justify-center mx-auto text-sm">
                      ⚙️
                    </div>
                    <h5 className="font-bold text-white text-base">{t.pilierReliability}</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">{t.pilierReliabilityDesc}</p>
                  </div>

                  {/* Pi 3 */}
                  <div className="p-6 bg-[#12131a] rounded-2xl border border-white/5 text-center space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-green-950/20 border border-green-900/30 text-green-400 flex items-center justify-center mx-auto text-sm">
                      🌲
                    </div>
                    <h5 className="font-bold text-white text-base">{t.pilierEco}</h5>
                    <p className="text-xs text-gray-400 leading-relaxed">{t.pilierEcoDesc}</p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TRAVELERS (TICKETING) TAB */}
          {activeTab === "travelers" && (
            <BookingSection lang={lang} t={t} />
          )}

          {/* FREIGHT TAB */}
          {activeTab === "freight" && (
            <FreightSection lang={lang} t={t} />
          )}

          {/* SYSTEM NETWORK MAP TAB */}
          {activeTab === "network" && (
            <MapSection lang={lang} t={t} />
          )}

          {/* TIMETABLES & TRAFFIC TAB */}
          {activeTab === "schedules" && (
            <SchedulesSection lang={lang} t={t} />
          )}

          {/* CAREERS RECRUITMENT TAB */}
          {activeTab === "careers" && (
            <CareersSection lang={lang} t={t} />
          )}

          {/* SUSTAINABILITY TAB */}
          {activeTab === "sustainability" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center animate-fade-in">
              <div className="space-y-6">
                <span className="text-xs font-mono text-[#0E6B3E] font-bold uppercase block tracking-wider">
                  {t.navSustainability}
                </span>
                <h3 className="text-3xl font-display font-medium text-white tracking-tight">
                  {t.sustainTitle}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {t.sustainDesc}
                </p>

                <div className="space-y-4 pt-2">
                  <div className="p-4 bg-[#12131a] rounded-xl border border-white/5 flex gap-4">
                    <div className="text-2xl text-emerald-400">🌱</div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.eco1Title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{t.eco1Desc}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#12131a] rounded-xl border border-white/5 flex gap-4">
                    <div className="text-2xl text-emerald-400">🐘</div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{t.eco2Title}</h4>
                      <p className="text-xs text-gray-400 mt-1">{t.eco2Desc}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Informative panel with graphic carbon calculators */}
              <div className="bg-[#12131a] p-8 rounded-2xl border border-white/5 text-center space-y-6">
                <span className="text-xs font-mono text-gray-500 uppercase">Éparnier du Carbone pour le Gabon</span>
                <div className="text-5xl font-black font-mono text-emerald-400">8.5x Moins</div>
                <p className="text-xs text-gray-400 max-w-sm mx-auto leading-relaxed">
                  Un seul convoi lourd de marchandises SOBAMA substitue jusqu'à 85 camions semi-remorques routiers, décongestionnant la Route Nationale 1 et réduisant considérablement la dégradation de l'asphalte routier gabonais.
                </p>

                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-sobama-green" style={{ width: "85%" }} />
                </div>
              </div>
            </div>
          )}

          {/* MEDIA CENTER TAB */}
          {activeTab === "media" && (
            <MediaSection lang={lang} t={t} />
          )}

          {/* CLIENT ACCOUNT PORTAL TAB */}
          {activeTab === "client" && (
            <CustomerPortal lang={lang} t={t} />
          )}

        </div>

        {/* GENERAL ASSISTANCE CHATBOT IA & FAQ AT BOTTOM OF PAGE */}
        <section className="bg-gradient-to-t from-[#0e0f15] to-transparent py-14 border-t border-white/5">
          <div className="space-y-10">
            <div className="text-center space-y-3">
              <span className="text-xs font-mono text-sobama-orange font-bold uppercase tracking-wider block">
                {lang === "FR" ? "Un doute ? Une assistance immédiate ?" : "Immediate Asssitance"}
              </span>
              <h2 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight">
                {t.assistanceTitle}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto">
                {t.assistanceDesc}
              </p>
            </div>

            <SupportChat lang={lang} t={t} />
          </div>
        </section>

        {/* GENERAL CONTACT FORM & INSTITUTIONAL ADDRESS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-16 border-t border-white/5" id="contact-coordinates">
          
          {/* Institutional Contact cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono text-sobama-orange font-bold uppercase block tracking-wider">
                {lang === "FR" ? "Coordonnées Civiles" : "HQ Directories"}
              </span>
              <h3 className="text-xl md:text-2xl font-display font-medium text-white tracking-tight mt-1">
                {t.contactTitle}
              </h3>
            </div>

            <div className="space-y-4">
              
              {/* Address */}
              <div className="p-4 bg-[#12131a] rounded-xl border border-white/5 flex gap-4">
                <MapPin className="text-sobama-orange w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-white font-bold block">{t.siegeSocial}</span>
                  <p className="text-xs text-gray-400 mt-1 leading-normal">
                    Boulevard de l'Indépendance, BP 489, Libreville, République Gabonaise.
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="p-4 bg-[#12131a] rounded-xl border border-white/5 flex gap-4">
                <Phone className="text-sobama-orange w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-white font-bold block">Boîte Téléphonique Directeur</span>
                  <p className="text-sm font-mono text-white mt-1 font-bold">
                    +241 01 70 80 90
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="p-4 bg-[#12131a] rounded-xl border border-white/5 flex gap-4">
                <Mail className="text-sobama-orange w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-white font-bold block">Support Courriel</span>
                  <p className="text-sm font-mono text-white mt-1 font-bold">
                    contact@sobama-rail.ga
                  </p>
                </div>
              </div>

            </div>

            <div className="text-[11px] text-gray-500 italic bg-[#12131a]/50 p-4 rounded-xl border border-white/5 leading-normal">
              {t.openingHours}
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-[#12131a] p-6 sm:p-8 rounded-2xl border border-white/5 shadow-xl h-fit">
            {contactSent ? (
              <div className="text-center py-10 space-y-3.5">
                <CheckCircle2 className="text-emerald-400 w-12 h-12 mx-auto animate-bounce" />
                <h4 className="text-lg font-bold text-white">{t.contactSuccess}</h4>
                <p className="text-xs text-gray-400 max-w-sm mx-auto">
                  Votre de demande de contact a été enregistrée à notre Secrétariat Général. Une réponse officielle vous sera adressée sous 48 heures ouvrées.
                </p>
                <button
                  onClick={() => setContactSent(false)}
                  className="text-xs text-sobama-orange hover:underline font-semibold mt-4"
                >
                  Rédiger un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <span className="block text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider mb-2">
                  {lang === "FR" ? "Laisser un message aux services administratifs" : "Leave a message for corporate administration"}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      required
                      placeholder={t.contactName}
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:border-sobama-orange"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      required
                      placeholder="E-mail"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:border-sobama-orange"
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    required
                    rows={4}
                    placeholder={t.contactMsg}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:border-sobama-orange resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sobama-blue hover:bg-sobama-blue-light text-white py-3 rounded-lg text-xs font-bold tracking-wide transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {t.contactSubmit}
                </button>
              </form>
            )}
          </div>

        </section>

      </main>

      {/* FOOTER COPRPORATE ACCREDITATION */}
      <footer className="bg-[#08090f] py-8 border-t border-white/5 text-xs text-gray-500 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-2">
            <Train className="w-4 h-4 text-sobama-orange" />
            <span>
              © 2026 SOBAMA (Société des Chemins de Fer du Gabon) SA. Tous droits réservés.
            </span>
          </div>

          <div className="flex gap-4 font-mono text-[10px]">
            <a href="#about" onClick={() => setActiveTab("about")} className="hover:text-white transition-colors">
              {lang === "FR" ? "Mentions Légales" : "Legals"}
            </a>
            <span>•</span>
            <a href="#about" onClick={() => setActiveTab("about")} className="hover:text-white transition-colors">
              {lang === "FR" ? "Sécurité ferroviaire" : "Safety rules"}
            </a>
            <span>•</span>
            <a href="#about" onClick={() => setActiveTab("about")} className="hover:text-white transition-colors">
              {lang === "FR" ? "Gouvernance" : "Government Relations"}
            </a>
          </div>

        </div>
      </footer>

    </div>
  );
}
