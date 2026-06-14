import React, { useState } from "react";
import { JOBS } from "../data";
import { Language, JobOpening } from "../types";
import { Briefcase, MapPin, CheckCircle2, CloudUpload, FileText, ChevronRight, Sparkles } from "lucide-react";

interface CareersSectionProps {
  lang: Language;
  t: any;
}

interface SubmittedApplication {
  jobTitle: string;
  candidateName: string;
  candidateEmail: string;
  fileName: string;
  status: "SUBMITTED" | "UNDER_REVIEW";
}

export default function CareersSection({ lang, t }: CareersSectionProps) {
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [applicationsList, setApplicationsList] = useState<SubmittedApplication[]>([]);
  
  // Apply Form State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [hasApplied, setHasApplied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB"
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile({
        name: file.name,
        size: (file.size / (1024 * 1024)).toFixed(2) + " MB"
      });
    }
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !selectedJob || !uploadedFile) {
      alert(lang === "FR" ? "Veuillez remplir tout le dossier et charger votre CV." : "Please fill in all details and attach your CV.");
      return;
    }

    const newApp: SubmittedApplication = {
      jobTitle: lang === "FR" ? selectedJob.title : selectedJob.titleEN,
      candidateName: fullName,
      candidateEmail: email,
      fileName: uploadedFile.name,
      status: "SUBMITTED"
    };

    setApplicationsList([newApp, ...applicationsList]);
    setHasApplied(true);

    // Reset Form Fields after brief simulation delay
    setTimeout(() => {
      setFullName("");
      setEmail("");
      setUploadedFile(null);
    }, 1000);
  };

  return (
    <div className="space-y-8 animate-fade-in" id="recruitment-hub">
      {/* Intro Banner */}
      <div className="bg-[#12131a] p-6 md:p-8 rounded-2xl border border-white/5 bg-gradient-to-br from-sobama-green/10 via-[#13171f] to-[#12131a] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-mono text-[#0E6B3E] tracking-wider uppercase font-semibold">
            {lang === "FR" ? "Ressources Humaines" : "Talent Strategy & Careers"}
          </span>
          <h2 className="text-2xl md:text-3xl font-display font-medium text-white tracking-tight mt-1">
            {t.careersTitle}
          </h2>
          <p className="text-sm text-gray-400 mt-2 max-w-xl">
            {t.careersDesc}
          </p>
        </div>
        <div className="bg-sobama-green/20 px-4 py-3 rounded-xl border border-sobama-green/35 text-xs text-white max-w-xs leading-relaxed shrink-0">
          📍 {lang === "FR" ? "Rejoignez plus de 1200 collaborateurs œuvrant pour l'excellence ferroviaire gabonaise !" : "Join more than 1200 employees driving Gabonese rail innovation!"}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: List Open Positions */}
        <div className="lg:col-span-7 space-y-4">
          <span className="block text-xs font-semibold font-mono text-gray-500 uppercase tracking-wider mb-2">
            {lang === "FR" ? "Offres d'emploi actuelles" : "Current Open Positions"}
          </span>

          <div className="space-y-4">
            {JOBS.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              return (
                <div
                  key={job.id}
                  onClick={() => {
                    setSelectedJob(job);
                    setHasApplied(false);
                  }}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                    isSelected
                      ? "bg-[#181b26] border-sobama-green/50 shadow-md ring-1 ring-sobama-green/20"
                      : "bg-[#12131a] border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-sobama-green bg-sobama-green/15 px-2 py-0.5 rounded font-bold uppercase">
                        {lang === "FR" ? job.department : job.departmentEN}
                      </span>
                      <h4 className="text-base text-white font-bold tracking-tight mt-1.5">
                        {lang === "FR" ? job.title : job.titleEN}
                      </h4>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-500 shrink-0 transition-transform ${isSelected ? "rotate-90 text-sobama-green" : ""}`} />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 font-mono">
                    <span className="flex items-center gap-1">
                      <Briefcase className="w-3.5 h-3.5 text-gray-500" />
                      {job.type}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-500" />
                      {job.location}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dynamic Job Details & Application Form */}
        <div className="lg:col-span-5 bg-[#12131a] p-6 rounded-2xl border border-white/5 h-fit shadow-xl">
          {selectedJob ? (
            <div className="space-y-6">
              {/* Job Info Summary */}
              <div>
                <span className="text-xs font-mono text-gray-500">{lang === "FR" ? "Description du poste" : "Job description"}</span>
                <h3 className="text-lg font-display text-white font-bold mt-1">
                  {lang === "FR" ? selectedJob.title : selectedJob.titleEN}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed mt-2.5">
                  {lang === "FR" ? selectedJob.description : selectedJob.descriptionEN}
                </p>
              </div>

              {/* Requirements */}
              <div>
                <span className="text-xs font-mono text-sobama-green font-semibold uppercase block mb-2">
                  {lang === "FR" ? "Profil Recherché & Compétences" : "Desired Profile & Skillsets"}
                </span>
                <ul className="space-y-2">
                  {(lang === "FR" ? selectedJob.requirements : selectedJob.requirementsEN).map((req, i) => (
                    <li key={i} className="text-xs text-gray-400 flex items-start gap-1.5 leading-tight">
                      <span className="text-sobama-green font-bold">✓</span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Apply Form */}
              <div className="pt-4 border-t border-white/5">
                {hasApplied ? (
                  <div className="bg-emerald-600/10 p-5 rounded-xl border border-emerald-500/20 text-center space-y-2 animate-scale-up">
                    <CheckCircle2 className="text-emerald-400 w-8 h-8 mx-auto" />
                    <span className="text-sm font-bold text-white block">{t.appliedSuccess}</span>
                    <p className="text-[11px] text-gray-400 leading-tight">
                      {t.appliedDesc}
                    </p>
                    <button
                      onClick={() => setHasApplied(false)}
                      className="text-xs text-sobama-green hover:underline mt-2 inline-block font-semibold"
                    >
                      {lang === "FR" ? "Soumettre un autre dossier" : "Submit another application"}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitApplication} className="space-y-4">
                    <span className="block text-xs font-semibold font-mono text-gray-400 uppercase tracking-wider">
                      {lang === "FR" ? "Candidater à ce poste" : "Apply for this opening"}
                    </span>

                    {/* Full Name */}
                    <div>
                      <input
                        type="text"
                        required
                        placeholder={lang === "FR" ? "Votre nom complet" : "Your full name"}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:border-sobama-green"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="E-mail"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#181922] border border-white/10 text-white rounded-lg p-2.5 text-xs focus:outline-none focus:border-sobama-green"
                      />
                    </div>

                    {/* CV drag and drop upload block */}
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`relative border-2 border-dashed rounded-xl p-5 text-center transition-all cursor-pointer ${
                        dragActive
                          ? "border-sobama-green bg-sobama-green/5"
                          : uploadedFile
                          ? "border-emerald-500/50 bg-emerald-900/5"
                          : "border-white/10 hover:border-white/20 bg-[#161720]"
                      }`}
                    >
                      <input
                        type="file"
                        id="cv-file-uploader"
                        accept=".pdf,.doc,.docx"
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      <label htmlFor="cv-file-uploader" className="cursor-pointer space-y-2 block">
                        <CloudUpload className={`w-8 h-8 mx-auto ${uploadedFile ? "text-emerald-400" : "text-gray-500"}`} />
                        {uploadedFile ? (
                          <div className="space-y-1">
                            <span className="text-xs text-white font-bold block truncate">{uploadedFile.name}</span>
                            <span className="text-[10px] text-gray-400 block font-mono">{uploadedFile.size}</span>
                          </div>
                        ) : (
                          <div>
                            <span className="text-xs text-white font-semibold block">
                              {lang === "FR" ? "Glissez-déposez votre CV" : "Drag & Drop your CV PDF"}
                            </span>
                            <span className="text-[10px] text-gray-500 block">
                              {lang === "FR" ? "ou cliquez pour parcourir les fichiers" : "or click to pick from device"}
                            </span>
                          </div>
                        )}
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-sobama-green hover:bg-emerald-600 text-white py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all shadow-md mt-2 cursor-pointer"
                    >
                      {t.applyBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 space-y-3 bg-[#111219] rounded-2xl border border-white/5 border-dashed">
              <Briefcase className="w-10 h-10 text-gray-600 mx-auto" />
              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                {lang === "FR"
                  ? "Sélectionnez l'une de nos offres d'emploi à gauche pour inspecter le cahier des charges et formuler votre dossier de candidature."
                  : "Pick one of our active corporate openings on the left side to review specifications and apply."}
              </p>
            </div>
          )}
        </div>

      </div>

      {/* RECRUITMENT HISTORY BOARD */}
      {applicationsList.length > 0 && (
        <div className="bg-[#12131a] p-6 rounded-2xl border border-white/5 shadow-xl transition-all">
          <span className="block text-xs font-semibold font-mono text-gray-500 uppercase tracking-wider mb-4">
            {lang === "FR" ? "Suivi de vos dossiers transmis (Session locale)" : "My applications status (Local Session)"}
          </span>
          <div className="space-y-3">
            {applicationsList.map((app, index) => (
              <div key={index} className="p-4 bg-[#181922] rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-lg bg-sobama-green/10 flex items-center justify-center text-[#0E6B3E] shrink-0 border border-sobama-green/20">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-white font-bold block">{app.jobTitle}</span>
                    <span className="text-[10px] text-gray-400 font-mono block">
                      {app.candidateName} | {app.fileName}
                    </span>
                  </div>
                </div>

                <div className="bg-emerald-500/10 px-3 py-1 rounded border border-emerald-500/20 text-[10px] font-mono text-emerald-400 uppercase font-bold">
                  {lang === "FR" ? "Reçu (Analyse)" : "Received (Review)"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
