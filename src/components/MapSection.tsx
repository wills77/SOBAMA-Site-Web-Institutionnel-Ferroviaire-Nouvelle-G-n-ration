import React, { useState, useMemo } from "react";
import { STATIONS } from "../data";
import { TransgabonaisStation, Language } from "../types";
import { MapPin, Search, Compass, Info, Train, Building2, Wind, ShieldAlert } from "lucide-react";

interface MapSectionProps {
  lang: Language;
  t: any;
}

export default function MapSection({ lang, t }: MapSectionProps) {
  const [selectedStation, setSelectedStation] = useState<TransgabonaisStation>(STATIONS[0]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStations = useMemo(() => {
    return STATIONS.filter((s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="bg-[#12131a] rounded-2xl border border-white/5 overflow-hidden shadow-2xl" id="interactive-map">
      {/* Top Banner */}
      <div className="p-6 md:p-8 border-b border-white/5 bg-gradient-to-r from-sobama-blue-dark via-[#141822] to-[#12131a]">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-sobama-orange tracking-wider uppercase font-semibold">
              {lang === "FR" ? "Réseau National Transgabonais" : "National Rail System"}
            </span>
            <h2 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight mt-1">
              {t.networkTitle}
            </h2>
            <p className="text-sm text-gray-400 mt-2 max-w-2xl">
              {t.networkDesc}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder={lang === "FR" ? "Rechercher une gare..." : "Search a station..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#181922] text-white pl-10 pr-4 py-2.5 rounded-lg border border-white/10 text-sm focus:outline-none focus:border-sobama-blue-light focus:ring-1 focus:ring-sobama-blue-light transition-all"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Visual Map (SVG) */}
        <div className="lg:col-span-8 p-6 bg-[#0e0f14] flex flex-col justify-between border-r border-white/5 relative min-h-[420px]">
          {/* Legend */}
          <div className="absolute top-4 left-4 z-10 bg-[#161722]/90 backdrop-blur-md px-3 py-2 rounded-lg border border-white/5 text-xs flex items-center gap-3 shadow-lg">
            <span className="flex items-center gap-1.5 text-gray-300">
              <span className="w-2.5 h-2.5 rounded-full bg-sobama-orange animate-pulse" />
              {lang === "FR" ? "Gares Principales" : "Main Stations"}
            </span>
            <span className="w-px h-3 bg-white/10" />
            <span className="text-gray-400">{t.mapLegend}</span>
          </div>

          <div className="w-full h-full flex items-center justify-center py-6">
            {/* Styled interactive railroad route */}
            <svg
              viewBox="0 0 900 360"
              className="w-full max-w-[850px] h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.6)]"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Gabon Equatorial Green Backdrop outline illustration */}
              <path
                d="M50,150 Q120,40 280,60 T600,30 T850,140 T780,320 T400,300 T180,280 Z"
                fill="url(#gabonGrad)"
                opacity="0.08"
              />

              <defs>
                <linearGradient id="gabonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0E6B3E" />
                  <stop offset="100%" stopColor="#0A3C7E" />
                </linearGradient>

                <linearGradient id="railGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#1664C4" />
                  <stop offset="50%" stopColor="#F58220" />
                  <stop offset="100%" stopColor="#0E6B3E" />
                </linearGradient>

                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Major Rivers illustration (Ogooué River running close to the track) */}
              <path
                d="M200,340 C280,240 200,180 340,150 T620,190 T800,150"
                fill="none"
                stroke="#1e3a5f"
                strokeWidth="2.5"
                strokeDasharray="4 4"
                opacity="0.4"
              />

              <text x="310" y="130" fill="#3b82f6" fontSize="11" opacity="0.4" className="font-mono">
                {lang === "FR" ? "Fleuve Ogooué" : "Ogooué River"}
              </text>

              {/* The Transgabonais Main Rail Line track */}
              {/* Back track shadow/glow */}
              <path
                d="M 50,120 L 130,135 L 250,180 L 380,220 L 450,150 L 580,190 L 700,240 L 790,200"
                fill="none"
                stroke="#0A3C7E"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.3"
                filter="url(#glow)"
              />
              
              {/* Main glowing train tracks */}
              <path
                d="M 50,120 L 130,135 L 250,180 L 380,220 L 450,150 L 580,190 L 700,240 L 790,200"
                fill="none"
                stroke="url(#railGrad)"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dashed railroad sleeper visual effect */}
              <path
                d="M 50,120 L 130,135 L 250,180 L 380,220 L 450,150 L 580,190 L 700,240 L 790,200"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="2 8"
                opacity="0.75"
              />

              {/* Station Indicators */}
              {STATIONS.map((station) => {
                const isSelected = selectedStation.id === station.id;
                return (
                  <g
                    key={station.id}
                    className="cursor-pointer group"
                    onClick={() => setSelectedStation(station)}
                  >
                    {/* Glowing outer circle */}
                    <circle
                      cx={station.coordinates.x}
                      cy={station.coordinates.y}
                      r={isSelected ? "14" : "10"}
                      fill={isSelected ? "rgba(245, 130, 32, 0.25)" : "rgba(10, 60, 126, 0.4)"}
                      className="transition-all duration-300 group-hover:r-15"
                    />

                    {/* Inner core circle */}
                    <circle
                      cx={station.coordinates.x}
                      cy={station.coordinates.y}
                      r={isSelected ? "6.5" : "4.5"}
                      fill={isSelected ? "#F58220" : "#1664C4"}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                      className="transition-all duration-300 group-hover:scale-125"
                    />

                    {/* Text Label */}
                    <text
                      x={station.coordinates.x}
                      y={station.coordinates.y - 18}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#9ca3af"}
                      fontSize={isSelected ? "13" : "11"}
                      fontWeight={isSelected ? "600" : "400"}
                      className="transition-all pointer-events-none font-display text-shadow"
                    >
                      {station.name.split(" ")[0]}
                    </text>

                    {/* Point Kilométrique Badge (PK) */}
                    <text
                      x={station.coordinates.x}
                      y={station.coordinates.y + 16}
                      textAnchor="middle"
                      fill={isSelected ? "#F58220" : "#4b5563"}
                      fontSize="9"
                      fontFamily="var(--font-mono)"
                      className="transition-all pointer-events-none"
                    >
                      PK {station.pk}
                    </text>
                  </g>
                );
              })}

              {/* Small schematic icons on nodes */}
              <g transform="translate(15, 340)" className="opacity-40">
                <text x="15" y="10" fill="#9ca3af" fontSize="10" className="font-mono">W ─── [Transgabonais Line] ─── E</text>
              </g>
            </svg>
          </div>

          {/* Quick Stats Grid representing physical metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-auto pt-4 border-t border-white/5">
            <div className="bg-[#14151f] p-3 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block">{lang === "FR" ? "Écartement" : "Track Gauge"}</span>
              <span className="text-sm font-mono font-bold text-white">1 435 mm (Standard)</span>
            </div>
            <div className="bg-[#14151f] p-3 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block">{lang === "FR" ? "Longueur totale" : "Total Length"}</span>
              <span className="text-sm font-mono font-bold text-sobama-orange">648 Kilomètres</span>
            </div>
            <div className="bg-[#14151f] p-3 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block">{lang === "FR" ? "Gestion Sécurité" : "Signal Controller"}</span>
              <span className="text-sm font-mono font-bold text-emerald-400">ATC / Automatic Block</span>
            </div>
            <div className="bg-[#14151f] p-3 rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 block">{lang === "FR" ? "Pente Maximale" : "Max Incline"}</span>
              <span className="text-sm font-mono font-bold text-white">0.9 %</span>
            </div>
          </div>
        </div>

        {/* Right Column: Dynamic Info Terminal Cards */}
        <div className="lg:col-span-4 p-6 bg-[#12131a] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/5">
              <div className="w-10 h-10 rounded-xl bg-sobama-orange/10 flex items-center justify-center border border-sobama-orange/20">
                <Compass className="text-sobama-orange w-5 h-5 animate-spin-slow" />
              </div>
              <div>
                <span className="text-xs font-mono text-gray-500 block">
                  {lang === "FR" ? "Fiche Technique Gare" : "Station Specs"}
                </span>
                <h3 className="text-lg font-display text-white font-semibold">
                  {selectedStation.name}
                </h3>
              </div>
            </div>

            {/* Station details */}
            <div className="mt-6 space-y-5">
              <div>
                <span className="text-[#F58220] font-mono text-xs font-bold uppercase tracking-wider block mb-1">
                  {lang === "FR" ? "Positionnement" : "Milestone Position"}
                </span>
                <div className="p-3 bg-[#181922] rounded-xl border border-white/5 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Point Kilométrique (PK)</span>
                  <span className="font-mono text-sm font-bold text-white px-2 py-0.5 bg-sobama-blue/30 rounded border border-sobama-blue/50">
                    PK {selectedStation.pk}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[#0E6B3E] font-mono text-xs font-bold uppercase tracking-wider block mb-1">
                  {lang === "FR" ? "Altitude Géographique" : "Geography Altitude"}
                </span>
                <div className="p-3 bg-[#181922] rounded-xl border border-white/5 flex justify-between items-center">
                  <span className="text-sm text-gray-400">Mètres au-dessus de la mer</span>
                  <span className="font-mono text-sm font-bold text-white flex items-center gap-1">
                    <Wind className="w-3.5 h-3.5 text-blue-400" />
                    {selectedStation.altitude}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-gray-400 font-mono text-xs font-bold uppercase tracking-wider block mb-1">
                  {lang === "FR" ? "Synopsis Régional" : "Regional Overview"}
                </span>
                <p className="text-sm text-gray-300 leading-relaxed bg-[#181922] p-4 rounded-xl border border-white/5">
                  {lang === "FR" ? selectedStation.description : selectedStation.descriptionEN}
                </p>
              </div>

              <div>
                <span className="text-blue-400 font-mono text-xs font-bold uppercase tracking-wider block mb-1">
                  {lang === "FR" ? "Activités Logistiques Officielles" : "Major Base Activities"}
                </span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedStation.activities.map((act, index) => (
                    <span
                      key={index}
                      className="text-xs bg-[#161720] text-gray-300 px-3 py-1.5 rounded-full border border-white/5 font-medium flex items-center gap-1.5"
                    >
                      {act.includes("VIP") || act.includes("Minéralier") ? (
                        <span className="w-1.5 h-1.5 rounded-full bg-sobama-orange" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-sobama-green" />
                      )}
                      {act}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 bg-[#181922]/50 p-4 rounded-xl border border-white/5 text-xs text-gray-400 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-sobama-orange shrink-0 mt-0.5" />
            <span>
              {lang === "FR"
                ? "Toutes nos gares de correspondances régionales disposent de bornes tactiles de paiement billetterie et de réseaux sécurisés connectés."
                : "All Transgabonais connecting nodes are outfitted with interactive ticketing kiosks, backup power supplies, and fast-lanes."}
            </span>
          </div>
        </div>
      </div>

      {/* Filtered Stations list for quick search clickable tags */}
      {searchQuery && (
        <div className="p-4 bg-[#14151d] border-t border-white/5">
          <span className="text-xs uppercase text-gray-500 block mb-2">
            {lang === "FR" ? "Résultats de recherche" : "Search results"} ({filteredStations.length}) :
          </span>
          <div className="flex flex-wrap gap-2">
            {filteredStations.map((station) => (
              <button
                key={station.id}
                onClick={() => {
                  setSelectedStation(station);
                  setSearchQuery(""); // clear query to close suggestions
                }}
                className="text-xs bg-sobama-blue/10 hover:bg-sobama-blue/30 text-sobama-blue-light px-3 py-1.5 rounded-lg border border-sobama-blue-light/20 transition-all font-semibold flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5" />
                {station.name} (PK {station.pk})
              </button>
            ))}
            {filteredStations.length === 0 && (
              <span className="text-xs text-gray-500 italic">
                {lang === "FR" ? "Aucune gare trouvée pour cette recherche." : "No matching station found."}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
