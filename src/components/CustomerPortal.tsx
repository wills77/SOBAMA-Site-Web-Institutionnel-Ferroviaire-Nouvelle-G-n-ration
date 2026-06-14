import React, { useState } from "react";
import { Language } from "../types";
import { User, Building, Landmark, Download, FileText, BarChart2, Bell, Shield, Calendar, RefreshCw, KeyRound } from "lucide-react";

interface CustomerPortalProps {
  lang: Language;
  t: any;
}

export default function CustomerPortal({ lang, t }: CustomerPortalProps) {
  const [portalType, setPortalType] = useState<"traveler" | "corporate">("traveler");
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [authId, setAuthId] = useState("");

  const handleSimulateLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authId.trim()) {
      setIsLoggedIn(true);
    }
  };

  return (
    <div className="bg-[#12131a] rounded-2xl border border-white/5 overflow-hidden shadow-xl" id="customer-portal">
      {/* Visual Top Ribbon with Tabs */}
      <div className="flex border-b border-white/5">
        <button
          onClick={() => setPortalType("traveler")}
          className={`flex-1 p-5 text-center font-display text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            portalType === "traveler"
              ? "bg-[#181b26] text-sobama-orange border-b-2 border-sobama-orange"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <User className="w-4 h-4" />
          {lang === "FR" ? "Espace Particulier / Voyageurs" : "Traveler Dashboard"}
        </button>

        <button
          onClick={() => setPortalType("corporate")}
          className={`flex-1 p-5 text-center font-display text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            portalType === "corporate"
              ? "bg-[#181b26] text-sobama-green border-b-2 border-sobama-green"
              : "text-gray-400 hover:text-white"
          }`}
        >
          <Building className="w-4 h-4" />
          {lang === "FR" ? "Espace Professionnel / Entreprises" : "Corporate Freight Portal"}
        </button>
      </div>

      <div className="p-6 md:p-8">
        
        {/* LOGIN SCREEN IF LOGGED OUT */}
        {!isLoggedIn ? (
          <div className="max-w-md mx-auto text-center py-6 space-y-6">
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-sobama-orange">
              <KeyRound className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                {lang === "FR" ? "Authentification Sécurisée" : "Secure Gate Portal"}
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {lang === "FR" 
                  ? "Saisissez votre matricule de d'abonnement ou code passager pour entrer." 
                  : "Enter your custom client code or account tag to query your private logs."}
              </p>
            </div>

            <form onSubmit={handleSimulateLogin} className="space-y-3">
              <input
                type="text"
                required
                placeholder={portalType === "traveler" ? "Code Passager (Ex: TRAVEL-GAB-51)" : "ID Entreprise / Comilog Mat"}
                value={authId}
                onChange={(e) => setAuthId(e.target.value)}
                className="w-full bg-[#181922] text-white border border-white/10 rounded-lg p-2.5 text-xs text-center focus:outline-none"
              />
              <button
                type="submit"
                className="w-full bg-[#1c2438] hover:bg-[#25324e] text-white py-2 rounded-lg text-xs font-bold transition-all"
              >
                {lang === "FR" ? "Se connecter" : "Log In"}
              </button>
            </form>
          </div>
        ) : (
          /* LOGGED IN VIEW */
          <div className="space-y-6 animate-fade-in">
            
            {/* TRAVELER VIEW */}
            {portalType === "traveler" ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left Card: Account profile info */}
                <div className="bg-[#181922] p-5 rounded-xl border border-white/5 space-y-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-sobama-orange/15 border border-sobama-orange/30 flex items-center justify-center text-sobama-orange">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-white font-bold block">William Angel Boussamba</span>
                      <span className="text-[10px] text-gray-500 font-mono block">Membres VIP n° 489-GAB</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-2 border-t border-white/5 pt-4">
                    <div className="flex justify-between text-gray-400">
                      <span>{lang === "FR" ? "Niveau fidélité" : "Loyalty Tier"}</span>
                      <span className="text-sobama-orange font-bold font-mono">Premium Gold</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Points cumulés</span>
                      <span className="text-white font-mono font-bold">12 400 pts</span>
                    </div>
                  </div>

                  <div className="p-3 bg-[#13141d] rounded-lg border border-white/5 text-[10px] text-gray-400 leading-normal flex items-start gap-2">
                    <Shield className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Vos informations voyageur sont protégées conformément à la charte d'utilisation.</span>
                  </div>
                </div>

                {/* Center Card: Active notifications alerts */}
                <div className="bg-[#181922] p-5 rounded-xl border border-white/5 space-y-4">
                  <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
                    <Bell className="w-4 h-4 text-sobama-orange" />
                    {lang === "FR" ? "Notifications d'exploitation" : "Active Service Bulletins"}
                  </h4>

                  <div className="space-y-3 text-xs leading-relaxed">
                    <div className="bg-[#1c1212] p-3 rounded-lg border border-red-900/10 space-y-1">
                      <span className="text-[9px] font-mono font-bold text-red-400">INFO EXPLOITATION - TRAVAUX VOIE</span>
                      <p className="text-gray-300 text-[10px]">Léger ralentissement à prévoir sur Omnibus du Mardi à Ndjolé (PK 182).</p>
                    </div>

                    <div className="bg-[#101614] p-3 rounded-lg border border-emerald-900/10 space-y-1">
                      <span className="text-[9px] font-mono font-bold text-emerald-400">ALERTE VOYAGE</span>
                      <p className="text-gray-300 text-[10px]">Embarquement VIP ouvert plus tôt (18h30) pour décongestionner le quai Owendo.</p>
                    </div>
                  </div>
                </div>

                {/* Right Card: Previous Travel logs */}
                <div className="bg-[#181922] p-5 rounded-xl border border-white/5 space-y-4 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-1.5 mb-3">
                      <Calendar className="w-4 h-4 text-sobama-blue-light" />
                      {lang === "FR" ? "Historique des Voyages" : "My journeys logs"}
                    </h4>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-baseline py-1.5 border-b border-white/5 text-gray-300">
                        <span>Owendo ➔ Franceville (VIP)</span>
                        <span className="font-mono text-gray-500 font-bold">12/2025</span>
                      </div>
                      <div className="flex justify-between items-baseline py-1.5 border-b border-white/5 text-gray-300">
                        <span>Franceville ➔ Ndjolé (Eco)</span>
                        <span className="font-mono text-gray-500 font-bold">10/2025</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => alert(lang==="FR" ? "Génération de l'attestation fiscale de voyage (simulation)" : "Generating fiscal travel voucher.")}
                    className="w-full bg-[#1f212f] text-gray-200 py-2 rounded-xl text-xs font-bold border border-white/5 flex items-center justify-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5 text-sobama-orange" />
                    {lang === "FR" ? "Relevé fiscal de transport" : "Corporate Tax Voucher"}
                  </button>
                </div>

              </div>
            ) : (
              /* CORPORATE FREIGHT VIEW */
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Contract Status info */}
                <div className="bg-[#181922] p-5 rounded-xl border border-[#0E6B3E]/30 space-y-4">
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-xl bg-[#0E6B3E]/10 border border-[#0E6B3E]/20 flex items-center justify-center text-sobama-green">
                      <Landmark className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-white font-bold block">COMILOG SA (Gabon)</span>
                      <span className="text-[10px] text-gray-500 font-mono block">Contrat Cadre #MIN-2026-FRET</span>
                    </div>
                  </div>

                  <div className="text-xs space-y-2.5 pt-4 border-t border-white/5">
                    <div className="flex justify-between text-gray-400">
                      <span>Statut Accord</span>
                      <span className="text-[#0E6B3E] font-bold font-mono">ACTIF / ENGAGÉ</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Rames allouées par jour</span>
                      <span className="text-white font-bold font-mono">3 Convois Lourds / 24h</span>
                    </div>
                  </div>
                </div>

                {/* Logistical Stats volumes chart representation */}
                <div className="bg-[#181922] p-5 rounded-xl border border-white/5 space-y-3.5 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
                      <BarChart2 className="w-4 h-4 text-sobama-green" />
                      Tonnage Expédié Q2 2026
                    </h4>
                    <span className="text-2xl font-mono text-white font-bold block mt-2">153 450 Tonnes</span>
                    <p className="text-[10px] text-gray-500 leading-relaxed mt-1">
                      Manganèse purifié extrait à Moanda, trié et inspecté au quai d'alimentation maritime.
                    </p>
                  </div>
                  
                  {/* Small progress meter rendering */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[10px] font-mono text-gray-400">
                      <span>Cible Contractuelle Trimestrielle</span>
                      <span>85% Réalisé</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-sobama-green rounded-full" style={{ width: "85%" }} />
                    </div>
                  </div>
                </div>

                {/* Invoices panel */}
                <div className="bg-[#181922] p-5 rounded-xl border border-white/5 space-y-4">
                  <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-sobama-green" />
                    Facturation Réglementaire
                  </h4>
                  
                  <div className="space-y-2.5 text-xs font-mono">
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-gray-300">FA-2026-05 (Mai)</span>
                      <button
                        onClick={() => alert("Facture PDF Mai chargée (simulation)")}
                        className="text-[10px] text-sobama-green hover:underline flex items-center gap-1 font-bold"
                      >
                        <Download className="w-3 h-3" /> PDF
                      </button>
                    </div>

                    <div className="flex justify-between items-center py-1.5 border-b border-white/5 font-mono">
                      <span className="text-gray-300">FA-2026-04 (Avril)</span>
                      <button
                        onClick={() => alert("Facture PDF Avril chargée (simulation)")}
                        className="text-[10px] text-sobama-green hover:underline flex items-center gap-1 font-bold"
                      >
                        <Download className="w-3 h-3" /> PDF
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            )}

            <div className="flex justify-between pt-4 border-t border-white/5 text-xs text-gray-400">
              <span className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                {lang === "FR" ? "Accès crypté par certificat numérique" : "Access logged under corporate certificates"}
              </span>
              <button
                onClick={() => setIsLoggedIn(false)}
                className="text-gray-500 hover:text-white transition-all underline font-semibold font-mono"
              >
                {lang === "FR" ? "Se déconnecter" : "Log Out"}
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
