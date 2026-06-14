import React, { useState } from "react";
import { STATIONS, SCHEDULES, CLASSES } from "../data";
import { Language, Booking } from "../types";
import { Calendar, User, Phone, Mail, FileText, CreditCard, CheckCircle2, Ticket, ArrowRight, ShieldCheck, Download, RefreshCw, Smartphone, Train } from "lucide-react";

interface BookingSectionProps {
  lang: Language;
  t: any;
}

export default function BookingSection({ lang, t }: BookingSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  
  // Selection Form States
  const [fromStation, setFromStation] = useState(STATIONS[0].name);
  const [toStation, setToStation] = useState(STATIONS[7].name);
  const [travelDate, setTravelDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 3);
    return d.toISOString().split("T")[0];
  });
  const [selectedTrain, setSelectedTrain] = useState(SCHEDULES[0]);
  const [selectedClassId, setSelectedClassId] = useState("economy");

  // Passenger States
  const [lastName, setLastName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [docId, setDocId] = useState("");

  // Payment Sim States
  const [paymentMethod, setPaymentMethod] = useState<"airtel" | "moov" | "card">("airtel");
  const [paymentMobileNum, setPaymentMobileNum] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isPaying, setIsPaying] = useState(false);

  // Issued Ticket State
  const [bookedTicket, setBookedTicket] = useState<Booking | null>(null);

  // Helper properties
  const selectedClass = CLASSES.find((c) => c.id === selectedClassId) || CLASSES[0];
  
  // Dynamic fare calculation based on PK distance: 
  const distancePriceFactor = React.useMemo(() => {
    const origin = STATIONS.find(s => s.name === fromStation) || STATIONS[0];
    const destination = STATIONS.find(s => s.name === toStation) || STATIONS[7];
    const pkDiff = Math.abs(origin.pk - destination.pk);
    // Base factor where Libreville to Franceville (648km) is exactly 1.0 multiplier
    return Math.max(0.2, pkDiff / 648);
  }, [fromStation, toStation]);

  const finalAmount = Math.round(selectedClass.price * distancePriceFactor);

  const handleNextToPassengerReg = () => {
    if (fromStation === toStation) {
      alert(lang === "FR" 
        ? "La gare de départ doit être différente de la gare d'arrivée." 
        : "Origin and destination stations must be different.");
      return;
    }
    setStep(2);
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lastName || !firstName || !phone || !email || !docId) {
      alert(lang === "FR" ? "Veuillez remplir toutes les informations passager." : "Please fill in all passenger details.");
      return;
    }
    setStep(3);
  };

  const handleSimulatePayment = () => {
    setIsPaying(true);
    // Simulate payment authorization processing lag
    setTimeout(() => {
      const generatedCode = `SB-${fromStation.slice(0,2).toUpperCase()}${toStation.slice(0,3).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const randomSeat = `Voiture ${Math.floor(1 + Math.random() * 6)}, Place ${Math.floor(1 + Math.random() * 45)}${["A", "B", "C", "D"][Math.floor(Math.random() * 4)]}`;
      
      const newBooking: Booking = {
        id: generatedCode,
        passengerLastName: lastName.toUpperCase(),
        passengerFirstName: firstName,
        passengerPhone: phone,
        passengerEmail: email,
        passengerDocId: docId.toUpperCase(),
        fromStation,
        toStation,
        travelDate,
        trainNumber: selectedTrain.trainNumber,
        travelClass: lang === "FR" ? selectedClass.name : selectedClass.nameEN,
        seatNumber: randomSeat,
        amountPaid: finalAmount,
        qrCodeValue: `SOBAMA-TICKET|${generatedCode}|${lastName.toUpperCase()}|${firstName}|Seat:${randomSeat}|Date:${travelDate}`,
        bookingTime: new Date().toLocaleString(),
        status: "CONFIRMED"
      };

      setBookedTicket(newBooking);
      setIsPaying(false);
      setStep(4);
    }, 2200);
  };

  const handleReset = () => {
    setLastName("");
    setFirstName("");
    setPhone("");
    setEmail("");
    setDocId("");
    setPaymentMobileNum("");
    setCardNum("");
    setCardExpiry("");
    setCardCvv("");
    setStep(1);
  };

  return (
    <div className="bg-[#12131a] rounded-2xl border border-white/5 overflow-hidden shadow-xl" id="ticketing-section">
      {/* Header Panel */}
      <div className="p-6 md:p-8 bg-gradient-to-r from-sobama-blue via-[#131a26] to-[#12131a] border-b border-white/5">
        <span className="text-xs font-mono text-sobama-orange tracking-wider uppercase font-semibold">
          {lang === "FR" ? "Services aux Passagers" : "Voucher System & Travel Classes"}
        </span>
        <h2 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight mt-1">
          {t.bookingSystemTitle}
        </h2>
        <p className="text-sm text-gray-300 mt-2">
          {t.bookingSub}
        </p>

        {/* Dynamic Step Wizard Progress Dots */}
        <div className="flex items-center gap-2 mt-6">
          {[1, 2, 3, 4].map((s) => {
            const isActive = step === s;
            const isCompleted = step > s;
            return (
              <React.Fragment key={s}>
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all duration-300 ${
                      isActive
                        ? "bg-sobama-orange text-white ring-4 ring-sobama-orange/25"
                        : isCompleted
                        ? "bg-sobama-green text-white"
                        : "bg-[#181922] text-gray-500 border border-white/5"
                    }`}
                  >
                    {isCompleted ? "✓" : s}
                  </div>
                  <span
                    className={`text-xs ml-1 hidden sm:inline ${
                      isActive ? "text-white font-medium" : "text-gray-500"
                    }`}
                  >
                    {s === 1
                      ? (lang === "FR" ? "Recherche" : "Search")
                      : s === 2
                      ? (lang === "FR" ? "Voyageur" : "Passenger")
                      : s === 3
                      ? (lang === "FR" ? "Paiement" : "Payment")
                      : (lang === "FR" ? "Billet" : "Ticket")}
                  </span>
                </div>
                {s < 4 && <div className={`h-px w-6 sm:w-12 ${step > s ? "bg-sobama-green" : "bg-white/5"}`} />}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Form Area */}
      <div className="p-6 md:p-8">
        
        {/* STEP 1: JOURNEY & SEAT SELECTION */}
        {step === 1 && (
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Origin Station */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 font-semibold">
                  {lang === "FR" ? "Gare d'Origine (Départ)" : "Origin Station (Departure)"}
                </label>
                <select
                  value={fromStation}
                  onChange={(e) => setFromStation(e.target.value)}
                  className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                >
                  {STATIONS.map((st) => (
                    <option key={st.id} value={st.name}>
                      {st.name} (PK {st.pk})
                    </option>
                  ))}
                </select>
              </div>

              {/* Destination Station */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 font-semibold">
                  {lang === "FR" ? "Gare d'Arrivée (Destination)" : "Destination Station (Arrival)"}
                </label>
                <select
                  value={toStation}
                  onChange={(e) => setToStation(e.target.value)}
                  className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                >
                  {STATIONS.map((st) => (
                    <option key={st.id} value={st.name}>
                      {st.name} (PK {st.pk})
                    </option>
                  ))}
                </select>
              </div>

              {/* Travel Date */}
              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 font-semibold">
                  {lang === "FR" ? "Date du Voyage" : "Date of Travel"}
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
                  <input
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-11 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Select Train Schedule */}
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-3 font-semibold">
                {lang === "FR" ? "Choisissez un convoi disponible" : "Select an available scheduled train"}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SCHEDULES.map((sch) => {
                  const isSel = selectedTrain.id === sch.id;
                  return (
                    <div
                      key={sch.id}
                      onClick={() => setSelectedTrain(sch)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex justify-between items-start ${
                        isSel
                          ? "bg-sobama-blue-dark/30 border-sobama-blue-light/50 shadow-lg"
                          : "bg-[#14151f] border-white/5 hover:border-white/10"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold text-sm tracking-tight">{sch.name}</span>
                          <span className={`text-[10px] uppercase font-mono px-2 py-0.5 rounded font-bold ${
                            sch.type === "Express" ? "bg-amber-500/15 text-amber-400" : "bg-blue-500/15 text-blue-400"
                          }`}>
                            {sch.type}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">{sch.route}</p>
                        <p className="text-[11px] text-gray-500">
                          {lang === "FR" ? "Fréquence : " : "Days: "}
                          {lang === "FR" ? sch.days.join(", ") : sch.daysEN.join(", ")}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-mono text-sobama-orange block font-semibold">{sch.departureTime}</span>
                        <span className="text-[10px] text-gray-500 font-mono block">{sch.duration}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Select Comfort Class Grid */}
            <div>
              <span className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-3 font-semibold">
                {t.selectClass}
              </span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {CLASSES.map((cls) => {
                  const isSel = selectedClassId === cls.id;
                  // Calculate dynamic cost
                  const costPrice = Math.round(cls.price * distancePriceFactor);
                  return (
                    <div
                      key={cls.id}
                      onClick={() => setSelectedClassId(cls.id)}
                      className={`p-5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSel
                          ? "bg-[#181b26] border-sobama-orange/60 shadow-md ring-1 ring-sobama-orange/30"
                          : "bg-[#14151f] border-white/5 hover:border-white/10"
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-white text-sm font-bold tracking-tight">
                            {lang === "FR" ? cls.name : cls.nameEN}
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold font-mono ${cls.badgeColor}`}>
                            {cls.id.toUpperCase()}
                          </span>
                        </div>

                        {/* Cost visual */}
                        <div className="mb-4">
                          <span className="text-2xl font-mono font-bold text-white">
                            {costPrice.toLocaleString("fr-FR")}
                          </span>
                          <span className="text-xs text-gray-400 ml-1">FCFA</span>
                        </div>

                        {/* Features List */}
                        <ul className="space-y-2 mb-4">
                          {(lang === "FR" ? cls.features : cls.featuresEN).map((feat, i) => (
                            <li key={i} className="text-xs text-gray-400 flex items-start gap-1.5 leading-tight">
                              <span className="text-sobama-green text-sm block leading-none">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {isSel && (
                        <div className="text-[11px] text-sobama-orange bg-sobama-orange/10 p-2 rounded border border-sobama-orange/20 text-center font-semibold mt-auto">
                          {lang === "FR" ? "Classe Sélectionnée" : "Selected Class"}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Price Preview & Proceed Button */}
            <div className="bg-[#14151e] p-6 rounded-xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs text-gray-400 block">{lang === "FR" ? "Estimation Tarifaire Voyage" : "Estimated Fare"}</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-3xl font-mono font-bold text-sobama-orange">{finalAmount.toLocaleString("fr-FR")}</span>
                  <span className="text-sm font-mono text-gray-300">FCFA</span>
                  <span className="text-xs text-gray-500 ml-2">
                    ({lang === "FR" ? "Taxes et franchise bagages comprises" : "Includes taxes & cargo franchise"})
                  </span>
                </div>
              </div>

              <button
                onClick={handleNextToPassengerReg}
                className="w-full sm:w-auto bg-sobama-blue hover:bg-sobama-blue-light text-white px-8 py-3.5 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                {lang === "FR" ? "Remplir les Infos Passager" : "Enter Passenger Details"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PASSENGER IDENTIFICATION */}
        {step === 2 && (
          <form onSubmit={handleNextToPayment} className="space-y-6 animate-fade-in">
            <div className="bg-[#14151f] p-5 rounded-xl border border-white/5 mb-6">
              <span className="text-xs text-gray-400 block font-mono uppercase tracking-wider font-semibold">
                {lang === "FR" ? "Synthèse Route" : "Route Summary"}
              </span>
              <div className="flex flex-col sm:flex-row justify-between sm:items-center mt-2 gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-base text-white font-bold">{fromStation}</span>
                  <ArrowRight className="text-sobama-orange w-4 h-4 shrink-0" />
                  <span className="text-base text-white font-bold">{toStation}</span>
                </div>
                <div className="bg-[#181922] px-3 py-1.5 rounded border border-white/5 text-xs text-gray-300">
                  <span className="text-gray-400 font-mono text-[10px] uppercase block">Train & Date</span>
                  <span className="font-bold">{selectedTrain.name}</span> | <span className="font-mono text-sobama-orange">{travelDate}</span>
                </div>
              </div>
            </div>

            <h3 className="text-lg font-display text-white font-semibold flex items-center gap-2">
              <User className="text-sobama-orange w-5 h-5" />
              {t.passengerInfo}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Last Name */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 font-semibold uppercase">{t.lastName}</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="Ex: BOUSSAMBA"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>

              {/* First Name */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 font-semibold uppercase">{t.firstName}</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="Ex: William Angel"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 font-semibold uppercase">{t.phone}</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    required
                    placeholder="Ex: +241 077 88 99 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono text-gray-400 mb-1.5 font-semibold uppercase">{t.email}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="email"
                    required
                    placeholder="Ex: william@mail.ga"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>

              {/* N° National ID */}
              <div className="md:col-span-2">
                <label className="block text-xs font-mono text-gray-400 mb-1.5 font-semibold uppercase">{t.docId}</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    placeholder="N° CNI ou Passeport en cours de validité (Ex: GAB-A98432L)"
                    value={docId}
                    onChange={(e) => setDocId(e.target.value)}
                    className="w-full bg-[#181922] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-white/5">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="bg-white/5 hover:bg-white/10 text-gray-300 px-6 py-3 rounded-lg text-sm transition-all shadow-inner"
              >
                {lang === "FR" ? "Retour" : "Back"}
              </button>
              <button
                type="submit"
                className="flex-1 bg-sobama-blue hover:bg-sobama-blue-light text-white px-6 py-3 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 shadow-lg cursor-pointer"
              >
                {lang === "FR" ? "Étape Suivante : Règlement" : "Next Step: Proceed to checkout"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: EMULATED SECURE PAYMENT */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-[#14151f] p-5 rounded-xl border border-white/5">
              <span className="text-xs text-gray-400 block font-mono">Détails de la facturation</span>
              <div className="flex justify-between items-baseline mt-1">
                <span className="text-white font-medium text-sm">
                  {firstName} {lastName.toUpperCase()} (1 Passager)
                </span>
                <span className="text-xl font-mono text-sobama-orange font-bold">
                  {finalAmount.toLocaleString("fr-FR")} FCFA
                </span>
              </div>
            </div>

            <h3 className="text-lg font-display text-white font-semibold flex items-center gap-2">
              <CreditCard className="text-sobama-orange w-5 h-5" />
              {t.paySecure}
            </h3>

            {/* Payment Method Selector */}
            <div className="grid grid-cols-3 gap-3">
              {/* Airtel Money */}
              <div
                onClick={() => setPaymentMethod("airtel")}
                className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${
                  paymentMethod === "airtel"
                    ? "bg-[#181b26] border-sobama-orange text-white"
                    : "bg-[#14151f] border-white/5 text-gray-400 hover:border-white/10"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-[10px] font-bold text-white tracking-widest leading-none">
                  AM
                </div>
                <span className="text-xs font-semibold">Airtel Money</span>
              </div>

              {/* Moov Money */}
              <div
                onClick={() => setPaymentMethod("moov")}
                className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${
                  paymentMethod === "moov"
                    ? "bg-[#181b26] border-sobama-orange text-white"
                    : "bg-[#14151f] border-white/5 text-gray-400 hover:border-white/10"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-mono font-bold text-white">
                  M
                </div>
                <span className="text-xs font-semibold">Moov Money</span>
              </div>

              {/* CB */}
              <div
                onClick={() => setPaymentMethod("card")}
                className={`p-4 rounded-xl border cursor-pointer flex flex-col items-center justify-center gap-2 transition-all ${
                  paymentMethod === "card"
                    ? "bg-[#181b26] border-sobama-orange text-white"
                    : "bg-[#14151f] border-white/5 text-gray-400 hover:border-white/10"
                }`}
              >
                <CreditCard className="w-6 h-6 text-gray-200" />
                <span className="text-xs font-semibold">Carte Bancaire</span>
              </div>
            </div>

            {/* Dynamic Form depending on method */}
            {paymentMethod !== "card" ? (
              <div className="space-y-3 bg-[#181922] p-5 rounded-xl border border-white/5">
                <label className="block text-xs font-mono text-gray-400">
                  {lang === "FR" ? "Numéro de Téléphone Mobile Money Libreville/Gabon" : "Gabon Mobile Wallet Number"}
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="tel"
                    required
                    placeholder="Ex: 077 44 55 66"
                    value={paymentMobileNum}
                    onChange={(e) => setPaymentMobileNum(e.target.value)}
                    className="w-full bg-[#14151e] border border-white/10 text-white rounded-lg pl-10 pr-3 p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all font-mono"
                  />
                </div>
                <p className="text-[11px] text-gray-500 leading-tight">
                  {lang === "FR" 
                    ? "Une demande de validation va être envoyée sur votre téléphone. Composez votre code secret de transaction à la réception de la notification push pour autoriser le prélèvement."
                    : "A push certification request will be dispatched to your handset. Kindly validate it with your corporate secret PIN to authorize the transaction."}
                </p>
              </div>
            ) : (
              <div className="space-y-4 bg-[#181922] p-5 rounded-xl border border-white/5">
                <div>
                  <label className="block text-xs font-mono text-gray-400 mb-1">Numéro de carte</label>
                  <input
                    type="text"
                    placeholder="4000 1234 5678 9010"
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    className="w-full bg-[#14151e] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Expiration</label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-[#14151e] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 mb-1">Code CVV</label>
                    <input
                      type="password"
                      placeholder="123"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      className="w-full bg-[#14151e] border border-white/10 text-white rounded-lg p-3 text-sm focus:outline-none focus:border-sobama-blue-light transition-all font-mono"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="p-4 bg-emerald-600/5 rounded-xl border border-emerald-600/10 flex items-center gap-3">
              <ShieldCheck className="text-emerald-500 w-5 h-5 shrink-0" />
              <span className="text-xs text-gray-300">
                {lang === "FR" 
                  ? "Serveur de paiement crypté aux normes de sécurité bancaire internationales PCI-DSS." 
                  : "Encrypted payment protocols following strict global PCI-DSS compliance."}
              </span>
            </div>

            <div className="flex gap-4 pt-4 border-t border-white/5">
              <button
                type="button"
                disabled={isPaying}
                onClick={() => setStep(2)}
                className="bg-white/5 hover:bg-white/10 text-gray-300 px-6 py-3 rounded-lg text-sm transition-all block max-w-xs"
              >
                {lang === "FR" ? "Retour" : "Back"}
              </button>

              <button
                type="button"
                disabled={isPaying}
                onClick={handleSimulatePayment}
                className="flex-1 bg-sobama-orange hover:bg-orange-600 text-white px-6 py-3.5 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
              >
                {isPaying ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    {lang === "FR" ? "Validation en cours..." : "Processing authorization..."}
                  </>
                ) : (
                  <>
                    {t.simPay}
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: BOARDING VOUCHER (E-TICKET COMPLETED) */}
        {step === 4 && bookedTicket && (
          <div className="space-y-6 animate-fade-in">
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/30 mx-auto mb-4">
                <CheckCircle2 className="text-emerald-400 w-8 h-8 animate-bounce" />
              </div>
              <h3 className="text-xl md:text-2xl font-display text-white font-bold">
                {t.ticketIssued}
              </h3>
              <p className="text-sm text-gray-400 mt-2 max-w-lg mx-auto">
                {t.ticketIssuedDesc}
              </p>
            </div>

            {/* The beautiful Boarding Voucher Card representation */}
            <div className="max-w-2xl mx-auto bg-gradient-to-b from-[#181923] to-[#14151e] rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
              
              {/* Header Branding */}
              <div className="p-5 bg-gradient-to-r from-sobama-blue to-sobama-blue-dark flex justify-between items-center text-white border-b border-white/5">
                <div className="flex items-center gap-2">
                  <Ticket className="text-sobama-orange w-5 h-5" />
                  <span className="font-display font-black tracking-widest text-lg">SOBAMA</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-mono tracking-wider text-gray-300 block">
                    {lang === "FR" ? "Billet Électronique" : "Digital Boarding Pass"}
                  </span>
                  <span className="font-mono text-xs font-bold text-sobama-orange">
                    {bookedTicket.id}
                  </span>
                </div>
              </div>

              {/* Transit layout with trains lines */}
              <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                
                {/* Traveler Journey details */}
                <div className="md:col-span-8 space-y-5">
                  <div className="flex justify-between items-center bg-[#111116] p-4 rounded-xl border border-white/5">
                    <div className="text-left">
                      <span className="text-[10px] text-gray-500 block uppercase font-mono">{t.from}</span>
                      <span className="text-sm text-white font-bold block">{bookedTicket.fromStation}</span>
                      <span className="text-[10px] text-sobama-orange block font-mono">
                        PK {STATIONS.find(s => s.name === bookedTicket.fromStation)?.pk}
                      </span>
                    </div>

                    <div className="flex flex-col items-center px-4">
                      <span className="text-[10px] text-gray-500 font-mono mb-1">{selectedTrain.trainNumber}</span>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-sobama-orange" />
                        <div className="h-[2px] w-12 bg-white/10 border-t border-dashed border-white/30" />
                        <Train className="w-4 h-4 text-gray-400" />
                        <div className="h-[2px] w-12 bg-white/10 border-t border-dashed border-white/30" />
                        <div className="w-1.5 h-1.5 rounded-full bg-sobama-green" />
                      </div>
                      <span className="text-[9px] text-gray-500 font-mono mt-1">{selectedTrain.duration}</span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] text-gray-500 block uppercase font-mono">{t.to}</span>
                      <span className="text-sm text-white font-bold block">{bookedTicket.toStation}</span>
                      <span className="text-[10px] text-sobama-green block font-mono">
                        PK {STATIONS.find(s => s.name === bookedTicket.toStation)?.pk}
                      </span>
                    </div>
                  </div>

                  {/* Passenger Metadata */}
                  <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                    <div className="bg-[#1b1c28] p-3 rounded-lg border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase">Passager</span>
                      <span className="text-white font-bold text-sm block mt-0.5 truncate">
                        {bookedTicket.passengerLastName} {bookedTicket.passengerFirstName}
                      </span>
                    </div>

                    <div className="bg-[#1b1c28] p-3 rounded-lg border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase">ID Document</span>
                      <span className="text-white font-semibold block mt-0.5">
                        {bookedTicket.passengerDocId}
                      </span>
                    </div>

                    <div className="bg-[#1b1c28] p-3 rounded-lg border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase">{lang === "FR" ? "Date & Départ" : "Fare Date"}</span>
                      <span className="text-white font-semibold block mt-0.5">
                        {bookedTicket.travelDate} @ 20:00
                      </span>
                    </div>

                    <div className="bg-[#1b1c28] p-3 rounded-lg border border-white/5">
                      <span className="text-gray-500 block text-[9px] uppercase">Cabine / {t.seat}</span>
                      <span className="text-sobama-orange font-bold block mt-0.5">
                        {bookedTicket.seatNumber} ({selectedClassId.toUpperCase()})
                      </span>
                    </div>
                  </div>
                </div>

                {/* QR-CODE VECTORED ELEMENT */}
                <div className="md:col-span-4 flex flex-col items-center justify-center p-4 bg-[#111116] rounded-xl border border-white/5">
                  <div className="bg-white p-2 rounded-lg inline-block shadow-md">
                    {/* SVG barcode generator simulation */}
                    <svg width="120" height="120" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                      <rect width="100" height="100" fill="white" />
                      {/* Fake pixel grids of standard QR codes */}
                      <g fill="black">
                        {/* Corners anchors */}
                        <path d="M5,5 h20 v20 h-20 z M9,9 h12 v12 h-12 z M75,5 h20 v20 h-20 z M79,9 h12 v12 h-12 z M5,75 h20 v20 h-20 z M9,79 h12 v12 h-12 z" />
                        {/* Smaller mock modules */}
                        <rect x="35" y="10" width="8" height="8" />
                        <rect x="45" y="15" width="8" height="12" />
                        <rect x="60" y="8" width="10" height="6" />
                        <rect x="30" y="30" width="12" height="6" />
                        <rect x="50" y="35" width="6" height="15" />
                        <rect x="15" y="45" width="12" height="12" />
                        <rect x="70" y="40" width="15" height="15" />
                        <rect x="35" y="60" width="8" height="25" />
                        <rect x="55" y="65" width="25" height="8" />
                        <rect x="75" y="80" width="12" height="12" />
                        <rect x="10" y="60" width="6" height="6" />
                        <rect x="42" y="80" width="14" height="6" />
                        <rect x="60" y="30" width="10" height="10" />
                        <rect x="85" y="30" width="8" height="6" />
                        {/* Tiny dots */}
                        <circle cx="50" cy="50" r="3" />
                        <circle cx="58" cy="58" r="2" />
                        <circle cx="32" cy="72" r="2.5" />
                      </g>
                    </svg>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500 mt-2 tracking-widest uppercase">
                    {lang === "FR" ? "Scanner aux bornes" : "Fast Scan Code"}
                  </span>
                </div>
              </div>

              {/* Total Paid bottom ribbon */}
              <div className="p-4 bg-[#1b1c28]/90 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-2">
                <div>
                  {lang === "FR" ? "Règlement effectué par Mobile Money :" : "Authorized transaction value:"}{" "}
                  <span className="text-[#F58220] font-mono font-bold">SUCCESS</span>
                </div>
                <div className="text-white font-mono font-bold text-sm">
                  {bookedTicket.amountPaid.toLocaleString("fr-FR")} FCFA
                </div>
              </div>
            </div>

            {/* Print & Return action layout */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => {
                  alert(lang === "FR" 
                    ? "Téléchargement du document PDF initié (Simulation)." 
                    : "Downloading ticket boarding pass (Simulation).");
                }}
                className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2 border border-white/10 cursor-pointer"
              >
                <Download className="w-4 h-4 text-sobama-orange" />
                {t.downloadTicket}
              </button>

              <button
                onClick={handleReset}
                className="bg-sobama-blue hover:bg-sobama-blue-light text-white px-6 py-3 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                {t.makeAnother}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
