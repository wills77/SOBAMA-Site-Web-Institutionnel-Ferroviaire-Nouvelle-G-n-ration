import React, { useState } from "react";
import { MOCK_CARGO } from "../data";
import { Language, CargoTracking } from "../types";
import { Search, Train, Anchor, Trees, FlameKindling, HelpCircle, ArrowRight, Truck, CheckCircle2, History, Package, Sparkles } from "lucide-react";

interface FreightSectionProps {
  lang: Language;
  t: any;
}

export default function FreightSection({ lang, t }: FreightSectionProps) {
  const [cargoId, setCargoId] = useState("");
  const [searchedCargo, setSearchedCargo] = useState<CargoTracking | null>(null);
  const [searchError, setSearchError] = useState("");

  // Estimator States
  const [commodityType, setCommodityType] = useState<"minerals" | "timber" | "containers" | "agri">("minerals");
  const [weightTons, setWeightTons] = useState(150);
  const [kilometers, setKilometers] = useState(338);

  const handleTrackCargo = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError("");
    setSearchedCargo(null);

    if (!cargoId.trim()) return;

    const match = MOCK_CARGO.find(
      (c) => c.trackingId.toUpperCase() === cargoId.trim().toUpperCase()
    );

    if (match) {
      setSearchedCargo(match);
    } else {
      setSearchError(t.noShipmentFound);
    }
  };

  // Cost calculator formula: Base rates per ton-kilometer
  const ratePerTonKm = {
    minerals: 25, // FCFA per ton-km
    timber: 35,
    containers: 40,
    agri: 20
  };

  const estimatedFreightCost = Math.round(weightTons * kilometers * ratePerTonKm[commodityType]);

  return (
    <div className="space-y-8 animate-fade-in" id="freight-section">
      
      {/* Search Bar Panel */}
      <div className="bg-[#12131a] p-6 md:p-8 rounded-2xl border border-white/5 shadow-xl">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <span className="text-xs font-mono text-[#F58220] tracking-wider uppercase font-semibold">
            {lang === "FR" ? "Suivi en Direct des Wagons" : "Heavy Convoys Telemetry"}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight">
            {lang === "FR" ? "Localisation de vos Marchandises" : "Transgabonais Logistical Freight Tracking"}
          </h2>
          <p className="text-sm text-gray-400 max-w-xl mx-auto">
            {lang === "FR" 
              ? "Entrez votre numéro de bordereau de transport pour géolocaliser l'avancement de votre convoi minéralier ou grumier." 
              : "Enter your freight manifest consignment tag to monitor high-weight shipments across our networks."}
          </p>

          <form onSubmit={handleTrackCargo} className="flex flex-col sm:flex-row gap-3 pt-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder={t.placeholderTrackN}
                value={cargoId}
                onChange={(e) => setCargoId(e.target.value)}
                className="w-full bg-[#181922] text-white pl-11 pr-4 py-3 rounded-xl border border-white/10 text-sm focus:outline-none focus:border-sobama-blue-light font-mono"
              />
            </div>
            <button
              type="submit"
              className="bg-sobama-blue hover:bg-sobama-blue-light text-white px-7 py-3 rounded-xl text-sm font-bold tracking-wide transition-all duration-300 shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {t.trackBtn}
            </button>
          </form>

          {/* Quick seeded search tags helper */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            <span className="text-xs text-gray-500 font-mono">Demo Tags:</span>
            {["MANG-489", "WOOD-102", "CONT-310", "AGRI-512"].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  setCargoId(tag);
                  const found = MOCK_CARGO.find(c => c.trackingId === tag);
                  if (found) {
                    setSearchedCargo(found);
                    setSearchError("");
                  }
                }}
                className="text-[10px] font-mono bg-white/5 hover:bg-white/10 text-gray-300 px-2.5 py-1 rounded-md border border-white/5 transitions-all"
              >
                {tag}
              </button>
            ))}
          </div>

          {searchError && (
            <p className="text-xs text-red-400 bg-red-950/20 px-4 py-2.5 rounded-lg border border-red-900/30 font-semibold">
              {searchError}
            </p>
          )}
        </div>
      </div>

      {/* TRACKING DETAILS DISPLAY IF SEARCHED */}
      {searchedCargo ? (
        <div className="bg-[#12131a] p-6 md:p-8 rounded-2xl border border-sobama-blue-light/20 shadow-2xl space-y-6 animate-fade-in">
          
          {/* Cargo Header Card */}
          <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 pb-6 border-b border-white/5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sobama-orange/15 border border-sobama-orange/30 flex items-center justify-center mt-1">
                {searchedCargo.type === "MINERAL" ? (
                  <FlameKindling className="text-sobama-orange w-6 h-6" />
                ) : searchedCargo.type === "TIMBER" ? (
                  <Trees className="text-green-400 w-6 h-6" />
                ) : searchedCargo.type === "CONTAINER" ? (
                  <Package className="text-blue-400 w-6 h-6" />
                ) : (
                  <Anchor className="text-emerald-400 w-6 h-6" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-400">{t.trackedShipment}</span>
                  <span className="font-mono text-xs font-bold text-sobama-orange px-2 py-0.5 bg-sobama-orange/10 rounded">
                    {searchedCargo.trackingId}
                  </span>
                </div>
                <h3 className="text-xl font-display font-bold text-white mt-1">
                  {searchedCargo.type === "MINERAL" 
                    ? (lang === "FR" ? "Manganèse Moanda" : "Moanda Manganese Ore convoi") 
                    : searchedCargo.type === "TIMBER"
                    ? (lang === "FR" ? "Convoi Forestier Okoumé" : "Okoume Log Timber convoi")
                    : searchedCargo.type === "CONTAINER"
                    ? (lang === "FR" ? "Fret Intermodal Importations" : "Commercial Intermodal Boxes")
                    : (lang === "FR" ? "Denrées Agricoles Régionales" : "Local Farming Supply")}
                </h3>
                <p className="text-xs text-gray-400 mt-2 italic leading-relaxed">
                  {lang === "FR" ? searchedCargo.statusDescription : searchedCargo.statusDescriptionEN}
                </p>
              </div>
            </div>

            <div className="text-right shrink-0 bg-[#161722] p-4 rounded-xl border border-white/5">
              <span className="text-[10px] uppercase font-mono text-gray-500 block">{t.statusText}</span>
              <span className={`text-sm font-semibold font-mono inline-block mt-1 px-3 py-1 rounded-full ${
                searchedCargo.status === "ARRIVED" 
                  ? "bg-emerald-600/10 text-emerald-400 border border-emerald-500/20" 
                  : "bg-blue-600/15 text-blue-400 border border-blue-500/20 animate-pulse"
              }`}>
                {searchedCargo.status.replace("_", " ")}
              </span>
            </div>
          </div>

          {/* Graphical Progress Bar */}
          <div className="space-y-3 p-6 bg-[#0f1016] rounded-xl border border-white/5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400">{t.currentLoc} : <strong className="text-white">{searchedCargo.currentLocation}</strong></span>
              <span className="font-mono text-sobama-orange font-bold text-sm">{searchedCargo.progress}%</span>
            </div>

            {/* Simulated Progress track bar */}
            <div className="relative w-full h-3 bg-white/5 rounded-full overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-sobama-blue to-sobama-orange rounded-full transition-all duration-1000"
                style={{ width: `${searchedCargo.progress}%` }}
              />
            </div>

            {/* Journey points milestones */}
            <div className="flex justify-between items-center text-[10px] font-mono text-gray-500 pt-1">
              <span>{searchedCargo.origin} (PK 0)</span>
              <span>Booué (PK 338)</span>
              <span>{searchedCargo.destination}</span>
            </div>
          </div>

          {/* Specifications Info layout */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 bg-[#181922] rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 font-semibold block">{t.cargoWeight}</span>
              <span className="text-lg font-mono font-bold text-white mt-1 block">
                {searchedCargo.weight.toLocaleString("fr-FR")} Tonnes
              </span>
            </div>

            <div className="p-4 bg-[#181922] rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 font-semibold block">{t.cargoWagons}</span>
              <span className="text-lg font-mono font-bold text-white mt-1 block">
                {searchedCargo.wagonsCount} Wagons Lourds
              </span>
            </div>

            <div className="p-4 bg-[#181922] rounded-xl border border-white/5">
              <span className="text-xs text-gray-500 font-semibold block">{t.etaText}</span>
              <span className="text-lg font-mono font-bold text-sobama-orange mt-1 block">
                {searchedCargo.eta}
              </span>
            </div>
          </div>

          {/* Shipment History Line Timeline */}
          <div className="pt-4">
            <h4 className="text-sm font-display font-bold text-white mb-4 flex items-center gap-2">
              <History className="w-4 h-4 text-sobama-orange" />
              {t.historyTitle}
            </h4>
            <div className="relative border-l-2 border-white/5 pl-4 ml-2.5 space-y-6">
              {searchedCargo.history.map((hist, ind) => (
                <div key={ind} className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[23px] top-1.5 w-3 h-3 rounded-full bg-sobama-orange border-2 border-[#12131a]" />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xs font-mono font-bold text-white bg-[#181922] px-2.5 py-0.5 rounded border border-white/5">
                        {hist.location}
                      </span>
                      <span className="text-[10px] text-gray-500 font-mono">{hist.date}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      {lang === "FR" ? hist.description : hist.descriptionEN}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* FEIGHT INFO & LOGISTIC ESTIMATOR TAB */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Logistics brochure card */}
        <div className="bg-[#12131a] p-6 md:p-8 rounded-2xl border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-mono text-[#0E6B3E] tracking-wider uppercase font-semibold">
              {lang === "FR" ? "Économie Nationale" : "Nation Logistical Spine"}
            </span>
            <h3 className="text-xl md:text-2xl font-display font-medium text-white tracking-tight">
              {lang === "FR" ? "Transport Massique Industriel" : "Bulk Rail Shipping Operations"}
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {lang === "FR" 
                ? "La SOBAMA exploite des rames minéralières et forestières pour garantir l'indépendance commerciale et l'acheminement des richesses naturelles du Gabon jusqu'au terminal portuaire d'Owendo." 
                : "SOBAMA coordinates high-weight rail freight arrays directly with key mineral and forestry companies including Comilog to transport goods smoothly."}
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-sobama-blue/20 flex items-center justify-center shrink-0 border border-sobama-blue/30 text-xs">
                  ⚒️
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Logistique Minéralière</span>
                  <p className="text-[11px] text-gray-400">Export par rames dédiées de manganèse (plus de 10 millions de tonnes transitant par an).</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-green-950/20 flex items-center justify-center shrink-0 border border-green-900/30 text-xs">
                  🪵
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Acheminement du Bois d'Œuvre</span>
                  <p className="text-[11px] text-gray-400">Soutien fort à la filière Okoumé pour le transport de grumes vers les scieries de Nkok et Libreville.</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-amber-950/20 flex items-center justify-center shrink-0 border border-amber-900/30 text-xs">
                  📦
                </div>
                <div>
                  <span className="text-xs font-bold text-white block">Fret Intermodal par Conteneurs</span>
                  <p className="text-[11px] text-gray-400">Raccordement direct du port maritime sec de Libreville pour l'approvisionnement des provinces.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3 bg-sobama-green/5 p-4 rounded-xl border border-sobama-green/15 text-xs text-gray-300">
            <Truck className="w-5 h-5 text-sobama-green shrink-0" />
            <span>
              {lang === "FR" 
                ? "Notre service Fret propose des solutions multimodales Rail-Route-Mer avec entreposage sous douane." 
                : "Our freight team customizes intermodal Rail-Road-Sea solutions spanning bonded storage options."}
            </span>
          </div>
        </div>

        {/* Cost Estimator Panel */}
        <div className="bg-[#12131a] p-6 md:p-8 rounded-2xl border border-white/5 space-y-6">
          <div>
            <span className="text-xs font-mono text-[#F58220] tracking-wider uppercase font-semibold">
              {lang === "FR" ? "Outil de Simulation" : "Estimation Tool"}
            </span>
            <h3 className="text-xl md:text-2xl font-display font-medium text-white tracking-tight mt-1">
              {lang === "FR" ? "Estimateur de Coûts Fret" : "Freight Cost Estimator"}
            </h3>
            <p className="text-xs text-gray-400 mt-1">
              {lang === "FR" 
                ? "Calculez de manière indicative le montant de votre transit ferroviaire lourd." 
                : "Obtain immediate estimates of expected shipment costs in secondary channels."}
            </p>
          </div>

          <div className="space-y-4">
            {/* Commodity dropdown */}
            <div>
              <label className="block text-xs font-semibold font-mono text-gray-400 mb-1.5 uppercase">
                {lang === "FR" ? "Type de Marchandise" : "Commodity Category"}
              </label>
              <select
                value={commodityType}
                onChange={(e: any) => setCommodityType(e.target.value)}
                className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-sm focus:outline-none focus:border-sobama-blue-light font-medium"
              >
                <option value="minerals">{lang === "FR" ? "Minérais lourds / Manganèse" : "Heavy ores / Manganese"}</option>
                <option value="timber">{lang === "FR" ? "Bois d'œuvre / Grumes" : "Wooden Log Timber"}</option>
                <option value="containers">{lang === "FR" ? "Conteneurs commerciaux ISO" : "ISO Dry Container loads"}</option>
                <option value="agri">{lang === "FR" ? "Denrées alimentaires & Maraîchage" : "Farming & Agro-industrial supplies"}</option>
              </select>
            </div>

            {/* Slider Cargo Weight */}
            <div>
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-gray-400">{lang === "FR" ? "Poids de la Cargaison" : "Load Weight"}</span>
                <span className="text-sobama-orange font-bold font-mono">{weightTons} Tonnes</span>
              </div>
              <input
                type="range"
                min="50"
                max="1500"
                step="50"
                value={weightTons}
                onChange={(e) => setWeightTons(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-sobama-orange"
              />
            </div>

            {/* Slider kilometers distance */}
            <div>
              <div className="flex justify-between items-center mb-1 text-xs font-mono">
                <span className="text-gray-400">{lang === "FR" ? "Distance d'acheminement" : "Shipping Distance"}</span>
                <span className="text-sobama-orange font-bold font-mono">{kilometers} Kilomètres (PK)</span>
              </div>
              <input
                type="range"
                min="35"
                max="648"
                step="5"
                value={kilometers}
                onChange={(e) => setKilometers(Number(e.target.value))}
                className="w-full h-1.5 bg-white/5 rounded-full appearance-none cursor-pointer accent-sobama-orange"
              />
              <div className="flex justify-between text-[10px] text-gray-500 font-mono mt-1">
                <span>Owendo to Ntoum (35 PK)</span>
                <span>Owendo to Franceville (648 PK)</span>
              </div>
            </div>

            {/* Final Estimate Output */}
            <div className="bg-[#181923] p-5 rounded-xl border border-white/5 text-center mt-5">
              <span className="text-xs text-gray-400 block font-mono">Estimation tarifaire hors taxes (H.T.)</span>
              <div className="flex justify-center items-baseline gap-1 mt-1">
                <span className="text-3xl font-mono font-bold text-white">
                  {estimatedFreightCost.toLocaleString("fr-FR")}
                </span>
                <span className="text-xs font-mono text-gray-300">FCFA</span>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 leading-tight">
                *Ceci est un devis estimatif simulé. Pour établir un contrat commercial officiel d'acheminement ferroviaire ou logistique, veuillez contacter notre Secrétariat Général Fret.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
