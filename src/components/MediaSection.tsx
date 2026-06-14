import React, { useState } from "react";
import { Language } from "../types";
import { Image, FileCode, Play, Newspaper, ExternalLink, Calendar } from "lucide-react";

interface MediaSectionProps {
  lang: Language;
  t: any;
}

export default function MediaSection({ lang, t }: MediaSectionProps) {
  const [activeTab, setActiveTab] = useState<"news" | "gallery">("news");

  // Mock corporate announcements
  const announcements = [
    {
      id: 1,
      tag: "Partenariat",
      tagEN: "Partnership",
      date: "12 Juin 2026",
      dateEN: "June 12, 2026",
      title: "Acquisition de 6 nouvelles locomotives de traction lourde de dernière génération",
      titleEN: "Procurement of 6 high-tonnage heavy hauling locomotives of latest category",
      desc: "SOBAMA officialise la commande de matériel moteur moderne pour densifier les cycles d'expédition de minerais lourd depuis Moanda et répondre à la demande croissante de Comilog.",
      descEN: "SOBAMA authorizes massive rolling stock expansion contract from international vendors to boost manganese cycle frequencies binding Moanda mines to coastal dry docks.",
    },
    {
      id: 2,
      tag: "Éco-Développement",
      tagEN: "Environment",
      date: "05 Juin 2026",
      dateEN: "June 5, 2026",
      title: "Lancement du programme d'aménagement des corridors de faune à Lopé",
      titleEN: "Inauguration of major wildlife bypass corridors in Lope forest perimeter",
      desc: "En collaboration avec l'Agence Nationale des Parcs Nationaux (ANPN), la SOBAMA s'engage à finaliser trois éco-passages pour minimiser les collisions accidentelles de mammifères sauvages.",
      descEN: "Working alongside ANPN national park authorities to create safe migration wildlife passages avoiding rails disruptions in protected rainforest ranges.",
    },
    {
      id: 3,
      tag: "Digitalisation",
      tagEN: "Digital",
      date: "25 Mai 2026",
      dateEN: "May 25, 2026",
      title: "Déploiement complet des bornes de billetterie automatique en gares passager",
      titleEN: "Complete rollout of fast-lane automated ticketing kiosks across terminals",
      desc: "Les gares d'Owendo, Ndjolé, Booué, Moanda et Franceville sont désormais dotées de guichets tactiles de paiement s'articulant avec nos solutions d'E-ticket à QR code.",
      descEN: "Passagers can now check in, buy, or modify reservations via standard contactless terminals matching mobile wallet payments.",
    }
  ];

  const galleryItems = [
    { id: "img-1", title: "Rame Voyageurs L'Équateur", category: "Trains" },
    { id: "img-2", title: "Terminal Minéralier Owendo", category: "Fret" },
    { id: "img-3", title: "Passage de Convoi à Ndjolé", category: "Voies" },
    { id: "img-4", title: "Soudure de Rails à Booué", category: "Infrastructure" }
  ];

  return (
    <div className="space-y-6 animate-fade-in" id="media-center">
      
      {/* Tab Selectors */}
      <div className="flex border-b border-white/5 gap-4">
        <button
          onClick={() => setActiveTab("news")}
          className={`pb-3 text-sm font-bold transition-all relative cursor-pointer ${
            activeTab === "news" ? "text-sobama-orange" : "text-gray-400 hover:text-white"
          }`}
        >
          {activeTab === "news" && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-sobama-orange" />
          )}
          {lang === "FR" ? "Actualités & Communiqués" : "Corporate Press & News"}
        </button>

        <button
          onClick={() => setActiveTab("gallery")}
          className={`pb-3 text-sm font-bold transition-all relative cursor-pointer ${
            activeTab === "gallery" ? "text-sobama-orange" : "text-gray-400 hover:text-white"
          }`}
        >
          {activeTab === "gallery" && (
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-sobama-orange" />
          )}
          {lang === "FR" ? "Galerie Photo Régionale" : "Photo & Project Gallery"}
        </button>
      </div>

      {activeTab === "news" ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {announcements.map((item) => (
            <div
              key={item.id}
              className="bg-[#12131a] p-5 rounded-2xl border border-white/5 flex flex-col justify-between h-80 hover:border-white/10 transition-all group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px] font-mono">
                  <span className="text-sobama-orange font-bold uppercase bg-sobama-orange/15 px-2.5 py-0.5 rounded">
                    {lang === "FR" ? item.tag : item.tagEN}
                  </span>
                  <span className="text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {lang === "FR" ? item.date : item.dateEN}
                  </span>
                </div>

                <h4 className="text-base text-white font-bold leading-snug group-hover:text-sobama-orange transition-colors">
                  {lang === "FR" ? item.title : item.titleEN}
                </h4>

                <p className="text-xs text-gray-400 leading-relaxed truncate-3-lines">
                  {lang === "FR" ? item.desc : item.descEN}
                </p>
              </div>

              <button
                onClick={() => {
                  alert(lang === "FR" ? "Ouverture du communiqué de presse complet (Simulation)." : "Opening full press logs (Simulation).");
                }}
                className="text-xs text-sobama-blue-light group-hover:underline font-semibold flex items-center gap-1 mt-4"
              >
                {lang === "FR" ? "Lire l'article complet" : "Read full document"}
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryItems.map((g) => (
            <div
              key={g.id}
              className="bg-[#12131a] border border-white/5 rounded-2xl overflow-hidden aspect-video relative group cursor-pointer"
            >
              {/* Premium abstract background layout instead of broken external images */}
              <div className="w-full h-full bg-gradient-to-tr from-sobama-blue-dark via-[#1a1b24] to-[#12131a] flex flex-col items-center justify-center p-6 text-center transition-all group-hover:scale-105">
                <div className="w-10 h-10 rounded-full bg-sobama-blue/20 flex items-center justify-center text-xs text-sobama-blue-light mb-2">
                  📷
                </div>
                <span className="text-[10px] font-mono text-sobama-orange uppercase font-bold px-2 py-0.5 bg-sobama-orange/10 rounded">
                  {g.category}
                </span>
                <span className="text-xs text-white font-semibold mt-2 block">{g.title}</span>
              </div>
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Play className="text-white w-6 h-6" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
