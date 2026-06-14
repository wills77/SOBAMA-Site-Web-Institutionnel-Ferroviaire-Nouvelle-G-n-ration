import React, { useState } from "react";
import { SCHEDULES } from "../data";
import { Language } from "../types";
import { AlertCircle, Clock, CheckCircle, Flame, Server, ArrowLeftRight, Signal } from "lucide-react";

interface SchedulesSectionProps {
  lang: Language;
  t: any;
}

export default function SchedulesSection({ lang, t }: SchedulesSectionProps) {
  // Mock operational status list
  const [lineStatus, setLineStatus] = useState<"clean" | "alert" | "work">("clean");

  // Dynamic board lists
  const liveTrains = [
    {
      num: "TRN-511",
      name: "L'Équateur (Express)",
      from: "Owendo (Libreville)",
      to: "Franceville",
      scheTime: "20:00",
      realTime: "20:00",
      status: "ON_TIME",
      track: "Voie A",
    },
    {
      num: "TRN-512",
      name: "L'Ogooué (Express)",
      from: "Franceville",
      to: "Owendo (Libreville)",
      scheTime: "20:00",
      realTime: "20:15",
      status: "DELAYED",
      track: "Voie B",
    },
    {
      num: "TRN-311",
      name: "Omnibus Transgabonais",
      from: "Owendo (Libreville)",
      to: "Franceville",
      scheTime: "08:15",
      realTime: "08:15",
      status: "DEPARTED",
      track: "Voie C",
    },
    {
      num: "TRN-312",
      name: "Omnibus du Haut-Ogooué",
      from: "Franceville",
      to: "Owendo (Libreville)",
      scheTime: "08:15",
      realTime: "08:15",
      status: "ARRIVED",
      track: "Voie A",
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in" id="schedules-dashboard">
      
      {/* Network Alert Banner */}
      <div className="bg-[#12131a] p-5 rounded-xl border border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/20">
            <Signal className="text-emerald-400 w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-gray-500 block uppercase">{lang === "FR" ? "État du Réseau Ferré" : "Track Signal Status"}</span>
            <h4 className="text-sm font-semibold text-white">
              {lineStatus === "clean" 
                ? (lang === "FR" ? "Trafic Fluide — Réseau Opérationnel" : "Traffic Flow Normal - System Fully Operational") 
                : (lang === "FR" ? "Ralentissement — PK 120 (Zone Équatoriale)" : "Speed Restrictions - PK 120 Equatorial zone")}
            </h4>
          </div>
        </div>

        <div className="flex gap-2">
          <button 
            onClick={() => setLineStatus("clean")}
            className={`text-[10px] font-semibold px-3 py-1.5 rounded-md border font-mono transition-all cursor-pointer ${
              lineStatus === "clean" 
                ? "bg-emerald-600/20 text-emerald-400 border-emerald-500/30" 
                : "bg-white/5 text-gray-400 border-white/5"
            }`}
          >
            {lang === "FR" ? "Normal" : "Normal"}
          </button>
          
          <button 
            onClick={() => setLineStatus("work")}
            className={`text-[10px] font-semibold px-3 py-1.5 rounded-md border font-mono transition-all cursor-pointer ${
              lineStatus === "work" 
                ? "bg-amber-600/20 text-amber-400 border-amber-500/30" 
                : "bg-white/5 text-gray-400 border-white/5"
            }`}
          >
            {lang === "FR" ? "Maintenance PK 120" : "Alert PK 120"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Departure Board Table */}
        <div className="lg:col-span-8 bg-[#12131a] p-6 rounded-2xl border border-white/5 shadow-xl space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <div>
              <h3 className="text-xl font-display font-medium text-white tracking-tight">
                {t.trafficTitle}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {t.trafficDesc}
              </p>
            </div>
            
            <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/25 flex items-center gap-1.5 font-bold uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              Live
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-white/5 font-mono text-gray-500 uppercase">
                  <th className="pb-3 font-semibold">{t.trainNumber}</th>
                  <th className="pb-3 font-semibold">{lang === "FR" ? "Nom" : "Train Name"}</th>
                  <th className="pb-3 font-semibold">{t.departure} ➔ {t.destination}</th>
                  <th className="pb-3 font-semibold text-center">{t.schedTime}</th>
                  <th className="pb-3 font-semibold text-center">{t.statusTab}</th>
                  <th className="pb-3 font-semibold text-right">{lang === "FR" ? "Quai" : "Dock"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {liveTrains.map((tr) => (
                  <tr key={tr.num} className="hover:bg-white/5 transition-colors">
                    <td className="py-4 font-mono font-bold text-sobama-orange">{tr.num}</td>
                    <td className="py-4 font-semibold text-white">{tr.name}</td>
                    <td className="py-4 text-gray-300">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate max-w-[130px]">{tr.from.split(" ")[0]}</span>
                        <ArrowLeftRight className="w-3 h-3 text-gray-500 shrink-0" />
                        <span className="truncate max-w-[130px]">{tr.to.split(" ")[0]}</span>
                      </div>
                    </td>
                    <td className="py-4 text-center font-mono">
                      <div className="space-y-0.5">
                        <span className="text-gray-300 block">{tr.scheTime}</span>
                        {tr.status === "DELAYED" && (
                          <span className="text-red-400 line-through text-[10px] block">{tr.realTime}</span>
                        )}
                      </div>
                    </td>
                    <td className="py-4 text-center">
                      <span className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold ${
                        tr.status === "ON_TIME" 
                          ? "bg-emerald-600/10 text-emerald-400" 
                          : tr.status === "DELAYED" 
                          ? "bg-red-600/10 text-red-400" 
                          : tr.status === "DEPARTED"
                          ? "bg-blue-600/10 text-blue-400"
                          : "bg-gray-700/20 text-gray-400"
                      }`}>
                        {tr.status === "ON_TIME" && t.ontime}
                        {tr.status === "DELAYED" && t.delayed}
                        {tr.status === "DEPARTED" && t.departed}
                        {tr.status === "ARRIVED" && t.arrived}
                      </span>
                    </td>
                    <td className="py-4 text-right font-mono font-semibold text-gray-400">{tr.track}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Grid column */}
        <div className="lg:col-span-4 space-y-6">
          {/* Static TIMETABLE REMINDER */}
          <div className="bg-[#12131a] p-6 rounded-2xl border border-white/5 shadow-xl space-y-4">
            <h4 className="text-sm font-display font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="text-sobama-orange w-4 h-4" />
              {lang === "FR" ? "Horaires réguliers de la semaine" : "Regular Timetable Cycles"}
            </h4>
            <div className="space-y-3.5 divide-y divide-white/5">
              
              <div className="pt-3 first:pt-0 space-y-1">
                <span className="text-xs font-bold text-white block">TRN-511 Owendo ➔ Franceville</span>
                <p className="text-[11px] text-gray-400">Lundi, Mercredi, Vendredi à 20:00 (Nuit Express)</p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-xs font-bold text-white block">TRN-512 Franceville ➔ Owendo</span>
                <p className="text-[11px] text-gray-400">Mardi, Jeudi, Dimanche à 20:00 (Nuit Express)</p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-xs font-bold text-white block">TRN-311 Omnibus Littoral-Hinterland</span>
                <p className="text-[11px] text-gray-400">Mardi et Samedi à 08:15 (Omnibus de Jour)</p>
              </div>

              <div className="pt-3 space-y-1">
                <span className="text-xs font-bold text-white block">TRN-312 Omnibus Haut-Ogooué-Littoral</span>
                <p className="text-[11px] text-gray-400">Mercredi et Dimanche à 08:15 (Omnibus de Jour)</p>
              </div>

            </div>
          </div>

          {/* Operational statistics */}
          <div className="bg-[#12131a] p-6 rounded-2xl border border-white/5 shadow-xl text-center space-y-1.5 bg-gradient-to-br from-sobama-blue-dark/20 to-[#12131a]">
            <Server className="w-8 h-8 text-sobama-blue-light mx-auto mb-2" />
            <h5 className="text-xs text-gray-400 font-mono">PONCTUALITÉ MOYENNE GLOBAL</h5>
            <span className="text-4xl font-mono font-black text-white">96.8 %</span>
            <p className="text-[10px] text-gray-500 leading-tight">
              Calculé à partir de l'indicateur d'arrivées aux terminus d'Owendo et Franceville (exercice 2025/2026).
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
