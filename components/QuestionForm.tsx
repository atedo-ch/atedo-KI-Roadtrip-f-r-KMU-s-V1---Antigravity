
import React, { useState } from 'react';
import { UserInput, QuizAnswer } from '../types';

interface Question {
  id: string;
  text: string;
  options: { code: 'A' | 'B' | 'C' | 'D'; text: string }[];
}

const INDUSTRY_OPTIONS = [
  "Industrie & Produktion",
  "Bau & Immobilien",
  "Handel (Retail / E-Commerce)",
  "Logistik & Transport",
  "Gesundheit & Pflege",
  "Bildung & Forschung",
  "Finanzdienstleistungen & Versicherung",
  "Professional Services (Beratung, Treuhand, Legal)",
  "IT & Software / SaaS",
  "Energie & Versorgung",
  "Hotellerie, Gastro & Tourismus",
  "Öffentliche Hand / Verwaltung",
  "Non-Profit / Verband",
  "Sonstiges"
];

const ROLE_OPTIONS = [
  "Geschäftsführung / Inhaber:in",
  "Bereichsleitung (Operations / Produktion)",
  "Bereichsleitung (Vertrieb / Marketing)",
  "IT-Leitung / CIO / CTO",
  "Data / BI / Analytics Lead",
  "HR / People & Culture",
  "Finanzen / Controlling",
  "Projekt-/Programmleitung / PMO",
  "Innovation / Digitalisierung",
  "Fachverantwortung (Teamlead)",
  "Sonstiges"
];

const GOAL_OPTIONS = [
  "Entscheidungsqualität verbessern (Führung/Management)",
  "Admin-Aufwand reduzieren (Automatisierung)",
  "Produktivität im Team steigern (Assistenz/Workflows)",
  "Vertrieb/Marketing effektiver machen (Leads, Angebote, Forecast)",
  "Kundenservice verbessern (Antwortzeiten, Wissensbasis)",
  "Beschaffung & Partnernetzwerk optimieren (Kosten, Risiken)",
  "Planung/Forecast verbessern (Nachfrage, Kapazität, Lager)",
  "Qualität & Fehler reduzieren (Prozesse, Dokumente, Compliance)",
  "HR & Recruiting verbessern (Talent, Skill-Matching, Onboarding)",
  "Wissensmanagement / Suche in Dokumenten (Intranet, Policies)",
  "Innovation/Neue Produkte & Services beschleunigen",
  "Sonstiges"
];

const GOAL_PROCESSES: Record<string, string[]> = {
  "Vertrieb/Marketing effektiver machen (Leads, Angebote, Forecast)": ["Lead-Generierung", "Angebotserstellung", "Sales-Forecasting"],
  "Kundenservice verbessern (Antwortzeiten, Wissensbasis)": ["KI-Chatbots", "Ticket-Klassifizierung", "Self-Service-Knowledge-Base"],
  "Beschaffung & Partnernetzwerk optimieren (Kosten, Risiken)": ["Vertrags-Analyse", "Einkaufs-Optimierung", "Lieferanten-Risikomanagement"],
  "Planung/Forecast verbessern (Nachfrage, Kapazität, Lager)": ["Bedarfs-Vorhersage", "Kapazitäts-Planung", "Lager-Optimierung"],
  "Qualität & Fehler reduzieren (Prozesse, Dokumente, Compliance)": ["Anomalie-Erkennung", "Qualitätssicherung", "Automatisierte Dokumentenprüfung"],
  "HR & Recruiting verbessern (Talent, Skill-Matching, Onboarding)": ["CV-Screening", "Mitarbeiter-Skill-Matching", "Onboarding-Assistent"]
};

const SECTIONS = [
  {
    title: "Basis-Infos",
    description: "Wer sind Sie und wohin soll die Reise gehen?",
    fields: true
  },
  {
    title: "Kompass: Daten & Strategie",
    description: "Wie sieht Ihr Fundament aus?",
    questions: [
      {
        id: "D1",
        text: "Datenverfügbarkeit: Wo liegen die wichtigsten Daten?",
        options: [
          { code: 'A', text: "Verteilt/unklar, Excel dominiert" },
          { code: 'B', text: "Mehrere Systeme/Silos, kein einheitlicher Zugriff" },
          { code: 'C', text: "Zentrale Quellen (ERP/CRM etc.), Zugriff definiert" },
          { code: 'D', text: "Zentrale Quellen + automatisierte Datenflüsse" }
        ]
      },
      {
        id: "D2",
        text: "Datenqualität: Wie gut sind Kundendaten, Aufträge, Produkte definiert?",
        options: [
          { code: 'A', text: "Häufig falsch/fehlend, keine Definitionen" },
          { code: 'B', text: "Teils ok, viel manuell" },
          { code: 'C', text: "Definierte Standards/Owner, meist stabil" },
          { code: 'D', text: "Quality Checks/KPIs laufen regelmässig" }
        ]
      },
      {
        id: "S1",
        text: "Zielklarheit: Gibt es klare Business-Ziele für KI/Daten?",
        options: [
          { code: 'A', text: "Wir müssen etwas machen" },
          { code: 'B', text: "Grobe Ziele, aber nicht operationalisiert" },
          { code: 'C', text: "Klare Ziele + priorisierte Themen" },
          { code: 'D', text: "Ziele + Messgrössen/KPIs + regelmässige Reviews" }
        ]
      },
      {
        id: "S2",
        text: "Handlungsfelder: Sind strategische/operative Felder priorisiert?",
        options: [
          { code: 'A', text: "Keine Priorisierung" },
          { code: 'B', text: "Liste vorhanden, ohne Bewertung" },
          { code: 'C', text: "2–3 priorisierte Felder mit Nutzenhypothesen" },
          { code: 'D', text: "Priorisiert + Budget/Ressourcen grob geklärt" }
        ]
      }
    ]
  },
  {
    title: "Kompass: Adoption & Performance",
    description: "Wie nutzt Ihr Team die neuen Werkzeuge?",
    questions: [
      {
        id: "A1",
        text: "Shadow-KI: Gibt es in Teams unkontrollierte KI-Nutzung?",
        options: [
          { code: 'A', text: "Ja, verbreitet, keine Regeln" },
          { code: 'B', text: "Vermutlich/teilweise, unklar" },
          { code: 'C', text: "Bekannt & akzeptierte Regeln im Aufbau" },
          { code: 'D', text: "Klare Richtlinien + sichere Tools + Schulung" }
        ]
      },
      {
        id: "A2",
        text: "Enablement: Können Mitarbeitende prototypen/integrieren?",
        options: [
          { code: 'A', text: "Keine Skills/kein Enablement" },
          { code: 'B', text: "Einzelne Champions" },
          { code: 'C', text: "Schulung/Onboarding, Prototyping möglich" },
          { code: 'D', text: "Enablement-Prozess + Integration in Alltag" }
        ]
      },
      {
        id: "P1",
        text: "Monitoring: Wie wird Erfolg/Leistung gemessen?",
        options: [
          { code: 'A', text: "Gar nicht" },
          { code: 'B', text: "Gelegentlich/gefühlt" },
          { code: 'C', text: "Definierte KPIs/OKRs für Prozesse" },
          { code: 'D', text: "KPIs + Monitoring-Rhythmus + Ownership" }
        ]
      },
      {
        id: "P2",
        text: "Skalierung: Wie gut skaliert ihr Verbesserungen?",
        options: [
          { code: 'A', text: "Gar nicht, Einzellösungen" },
          { code: 'B', text: "Einzelne Automationen ohne Standard" },
          { code: 'C', text: "Standards/Plattformen, wiederholbar" },
          { code: 'D', text: "Skalierung bewusst gesteuert" }
        ]
      }
    ]
  },
  {
    title: "Kompass: Governance & Team",
    description: "Sicherheit und Mindset.",
    questions: [
      {
        id: "G1",
        text: "Verantwortung: Sind Verantwortlichkeiten & Risiko-Steuerung geklärt?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Informell" },
          { code: 'C', text: "Rollen/Owner definiert" },
          { code: 'D', text: "Rollen + Risikomanagement-Prozess" }
        ]
      },
      {
        id: "G2",
        text: "Transparenz: Ist Nachvollziehbarkeit/Kommunikation geregelt?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Punktuell" },
          { code: 'C', text: "Richtlinien für Daten/Erklärbarkeit" },
          { code: 'D', text: "Richtlinien + dokumentierte Entscheidungen" }
        ]
      },
      {
        id: "I1",
        text: "Mindset: Wird KI als Verstärker menschlicher Leistung verstanden?",
        options: [
          { code: 'A', text: "Angst/Abwehr" },
          { code: 'B', text: "Gemischt, wenig gemeinsame Sprache" },
          { code: 'C', text: "Gemeinsames Verständnis (Augment not Replace)" },
          { code: 'D', text: "Aktiv gefördert & in Führung verankert" }
        ]
      },
      {
        id: "I2",
        text: "Team-Changeability: Wie hoch ist die Veränderungsfähigkeit?",
        options: [
          { code: 'A', text: "Stark siloed, Widerstände" },
          { code: 'B', text: "Teils kooperativ" },
          { code: 'C', text: "Funktionsübergreifend möglich" },
          { code: 'D', text: "One-Team-Mentalität, Vorwärtsdrang" }
        ]
      }
    ]
  },
  {
    title: "Landkarte & Leitplanken",
    description: "Umsetzungsplanung und Sicherheit.",
    questions: [
      {
        id: "C1",
        text: "Wertschöpfung: Ist das Problem/Nutzen messbar beschrieben?",
        options: [
          { code: 'A', text: "Vage Idee" },
          { code: 'B', text: "Problem klar, Nutzen unklar" },
          { code: 'C', text: "Nutzenhypothese + Messidee" },
          { code: 'D', text: "Klare Nutzenmessung & Business Case" }
        ]
      },
      {
        id: "C2",
        text: "Anspruchsgruppen: Sind Nutzer/Betroffene identifiziert?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Teilweise" },
          { code: 'C', text: "Klar identifiziert, Einbindung geplant" },
          { code: 'D', text: "Einbindung strukturiert (Feedback/Abnahme)" }
        ]
      },
      {
        id: "C3",
        text: "Ressourcen: Daten/Skills/Budget verfügbar?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Teilweise" },
          { code: 'C', text: "Überwiegend" },
          { code: 'D', text: "Zugesichert + Verantwortliche benannt" }
        ]
      },
      {
        id: "C4",
        text: "Ergebnisse/KPIs: Ist Erfolg definiert?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Grob" },
          { code: 'C', text: "Klar" },
          { code: 'D', text: "Klar + Review-Rhythmus" }
        ]
      },
      {
        id: "L1",
        text: "Fairness: Wird Nutzen/Risiko (z.B. Diskriminierung) geprüft?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Ad hoc" },
          { code: 'C', text: "Checkliste/Review vorhanden" },
          { code: 'D', text: "Review + Dokumentation + Stop-Kriterien" }
        ]
      },
      {
        id: "L2",
        text: "DSG & Compliance: Gibt es konforme Leitplanken?",
        options: [
          { code: 'A', text: "Nein" },
          { code: 'B', text: "Unklar, 'IT macht das'" },
          { code: 'C', text: "Klarer Prozess + Verantwortliche" },
          { code: 'D', text: "Prozess + Schulung + Auditfähigkeit" }
        ]
      }
    ]
  }
];

export const QuestionForm: React.FC<{ onSubmit: (input: UserInput) => void; error: string | null }> = ({ onSubmit, error }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [industry, setIndustry] = useState('');
  const [industryOther, setIndustryOther] = useState('');
  const [role, setRole] = useState('');
  const [roleOther, setRoleOther] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [primaryGoal, setPrimaryGoal] = useState('');
  const [primaryGoalOther, setPrimaryGoalOther] = useState('');
  const [selectedProcesses, setSelectedProcesses] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, 'A' | 'B' | 'C' | 'D'>>({});

  const isCurrentStepComplete = () => {
    const section = SECTIONS[currentSection];
    if (section.fields) {
      const industryOk = industry !== "Sonstiges" ? !!industry : !!industryOther;
      const roleOk = role !== "Sonstiges" ? !!role : !!roleOther;
      const goalOk = primaryGoal !== "Sonstiges" ? !!primaryGoal : !!primaryGoalOther;
      return industryOk && roleOk && !!teamSize && goalOk;
    }
    const currentQ = section.questions?.[currentQuestionIndex];
    return currentQ ? !!answers[currentQ.id] : false;
  };

  const handleNext = () => {
    const section = SECTIONS[currentSection];
    
    if (section.fields) {
      setCurrentSection(1);
      setCurrentQuestionIndex(0);
    } else {
      if (section.questions && currentQuestionIndex < section.questions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
      } else if (currentSection < SECTIONS.length - 1) {
        setCurrentSection(prev => prev + 1);
        setCurrentQuestionIndex(0);
      } else {
        const quizAnswers: QuizAnswer[] = Object.entries(answers).map(([id, code]) => ({ id, code: code as 'A' | 'B' | 'C' | 'D' }));
        
        const finalIndustry = industry === "Sonstiges" ? `Sonstiges: ${industryOther}` : industry;
        const finalRole = role === "Sonstiges" ? `Sonstiges: ${roleOther}` : role;
        let finalGoal = primaryGoal === "Sonstiges" ? `Sonstiges: ${primaryGoalOther}` : primaryGoal;
        if (selectedProcesses.length > 0) {
          finalGoal += ` (Fokus-Prozesse: ${selectedProcesses.join(', ')})`;
        }

        onSubmit({
          industry: finalIndustry,
          role: finalRole,
          team_size: teamSize,
          primary_goal: finalGoal,
          answers: quizAnswers
        });
      }
    }
  };

  const handleBack = () => {
    if (currentSection === 0) return;

    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      const prevSection = currentSection - 1;
      setCurrentSection(prevSection);
      if (SECTIONS[prevSection].fields) {
        setCurrentQuestionIndex(0);
      } else {
        setCurrentQuestionIndex((SECTIONS[prevSection].questions?.length || 1) - 1);
      }
    }
  };

  const section = SECTIONS[currentSection];
  const totalQuestions = SECTIONS.reduce((acc, s) => acc + (s.questions?.length || 0), 0);
  const currentGlobalQuestionNum = SECTIONS.slice(1, currentSection).reduce((acc, s) => acc + (s.questions?.length || 0), 0) + currentQuestionIndex + 1;

  const toggleProcess = (process: string) => {
    setSelectedProcesses(prev => 
      prev.includes(process) ? prev.filter(p => p !== process) : [...prev, process]
    );
  };

  const handleAnswerSelect = (qId: string, code: 'A' | 'B' | 'C' | 'D') => {
    setAnswers(prev => ({ ...prev, [qId]: code } as Record<string, 'A' | 'B' | 'C' | 'D'>));
    setTimeout(() => {
        handleNext();
    }, 300);
  };

  return (
    <div className="bg-white/5 rounded-[2.5rem] card-shadow overflow-hidden border border-white/10 max-w-2xl mx-auto min-h-[500px] flex flex-col text-white">
      <div className="bg-atedo-navy px-8 py-12 flex justify-between items-center border-b border-white/5">
        <div>
          <h2 className="text-3xl font-black italic">{section.title}</h2>
          <p className="text-white/40 text-sm mt-2 font-bold uppercase tracking-widest">
            {section.fields ? section.description : `Frage ${currentGlobalQuestionNum} von ${totalQuestions}`}
          </p>
        </div>
        {!section.fields && (
          <div className="text-xs font-black text-atedo-coral bg-white/5 px-4 py-2 rounded-full border border-white/10">
             {Math.round((currentGlobalQuestionNum / totalQuestions) * 100)}%
          </div>
        )}
      </div>

      <div className="w-full bg-white/5 h-1">
        <div 
          className="bg-atedo-coral h-1 transition-all duration-700 ease-out" 
          style={{ 
            width: section.fields 
                ? '5%' 
                : `${((currentGlobalQuestionNum / totalQuestions) * 100)}%` 
          }}
        />
      </div>
      
      <div className="p-8 md:p-12 flex-grow flex flex-col bg-[#142942]">
        {error && (
          <div className="p-4 bg-rose-500/20 border border-rose-500/30 text-rose-200 rounded-2xl text-sm flex items-center space-x-3 mb-6">
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="flex-grow">
          {section.fields ? (
            <div className="space-y-6 animate-in fade-in duration-500">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Branche</label>
                <select
                  value={industry}
                  onChange={e => setIndustry(e.target.value)}
                  className="w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all appearance-none"
                >
                  <option value="" className="bg-atedo-navy">Wählen...</option>
                  {INDUSTRY_OPTIONS.map(opt => <option key={opt} value={opt} className="bg-atedo-navy">{opt}</option>)}
                </select>
                {industry === "Sonstiges" && (
                  <input
                    type="text"
                    value={industryOther}
                    onChange={e => setIndustryOther(e.target.value)}
                    placeholder="Bitte Branche spezifizieren..."
                    className="mt-3 w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all animate-in slide-in-from-top-2"
                  />
                )}
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Ihre Rolle</label>
                <select
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  className="w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all appearance-none"
                >
                  <option value="" className="bg-atedo-navy">Wählen...</option>
                  {ROLE_OPTIONS.map(opt => <option key={opt} value={opt} className="bg-atedo-navy">{opt}</option>)}
                </select>
                {role === "Sonstiges" && (
                  <input
                    type="text"
                    value={roleOther}
                    onChange={e => setRoleOther(e.target.value)}
                    placeholder="Bitte Rolle spezifizieren..."
                    className="mt-3 w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all animate-in slide-in-from-top-2"
                  />
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Mitarbeitende</label>
                  <select
                    value={teamSize}
                    onChange={e => setTeamSize(e.target.value)}
                    className="w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all appearance-none"
                  >
                    <option value="" className="bg-atedo-navy">Wählen...</option>
                    <option value="1-10" className="bg-atedo-navy">1-10</option>
                    <option value="11-50" className="bg-atedo-navy">11-50</option>
                    <option value="51-250" className="bg-atedo-navy">51-250</option>
                    <option value="250+" className="bg-atedo-navy">250+</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-white/40 uppercase tracking-[0.2em] ml-1">Hauptziel</label>
                  <select
                    value={primaryGoal}
                    onChange={e => {
                      setPrimaryGoal(e.target.value);
                      setSelectedProcesses([]);
                    }}
                    className="w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all appearance-none"
                  >
                    <option value="" className="bg-atedo-navy">Wählen...</option>
                    {GOAL_OPTIONS.map(opt => <option key={opt} value={opt} className="bg-atedo-navy">{opt}</option>)}
                  </select>
                </div>
              </div>

              {primaryGoal === "Sonstiges" && (
                <input
                  type="text"
                  value={primaryGoalOther}
                  onChange={e => setPrimaryGoalOther(e.target.value)}
                  placeholder="Bitte Ziel spezifizieren..."
                  className="w-full px-6 py-5 rounded-2xl border border-white/10 bg-white/5 text-white focus:ring-4 focus:ring-atedo-coral/20 focus:border-atedo-coral/50 outline-none transition-all animate-in slide-in-from-top-2"
                />
              )}

              {GOAL_PROCESSES[primaryGoal] && (
                <div className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="block text-[10px] font-black text-white/40 tracking-[0.2em] uppercase">Prozess-Fokus</label>
                  <div className="flex flex-wrap gap-2">
                    {GOAL_PROCESSES[primaryGoal].map(proc => (
                      <button
                        key={proc}
                        type="button"
                        onClick={() => toggleProcess(proc)}
                        className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                          selectedProcesses.includes(proc)
                            ? 'bg-atedo-coral text-[#193250] border-atedo-coral shadow-lg'
                            : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {proc}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div key={`${currentSection}-${currentQuestionIndex}`} className="space-y-8 animate-in slide-in-from-right-10 fade-in duration-500">
              {section.questions?.[currentQuestionIndex] && (
                <div className="space-y-8">
                  <h4 className="font-black italic text-white text-3xl md:text-4xl leading-tight">
                    {section.questions[currentQuestionIndex].text}
                  </h4>
                  <div className="grid grid-cols-1 gap-4">
                    {section.questions[currentQuestionIndex].options.map(opt => (
                      <button
                        key={opt.code}
                        onClick={() => handleAnswerSelect(section.questions![currentQuestionIndex].id, opt.code as 'A' | 'B' | 'C' | 'D')}
                        className={`w-full text-left px-8 py-6 rounded-3xl border transition-all flex items-center space-x-6 group ${
                          answers[section.questions![currentQuestionIndex].id] === opt.code
                            ? 'border-atedo-coral bg-atedo-coral/10 text-white ring-4 ring-atedo-coral/5'
                            : 'border-white/10 hover:border-white/30 text-white/70 hover:bg-white/5'
                        }`}
                      >
                        <span className={`w-12 h-12 rounded-2xl flex items-center justify-center border font-black text-lg transition-all flex-shrink-0 ${
                          answers[section.questions![currentQuestionIndex].id] === opt.code 
                            ? 'bg-atedo-coral text-[#193250] border-atedo-coral' 
                            : 'bg-white/5 text-white/40 border-white/10 group-hover:border-white/30'
                        }`}>
                          {opt.code}
                        </span>
                        <span className="text-lg font-bold">{opt.text}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="pt-10 flex flex-col sm:flex-row items-center gap-4">
          {currentSection > 0 && (
            <button
              onClick={handleBack}
              className="btn-atedo border border-white/10 bg-white/5 text-white w-full sm:w-auto"
            >
              <span>Zurück</span>
              <div className="btn-icon-circle">←</div>
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!isCurrentStepComplete()}
            className={`btn-atedo flex-grow w-full py-6 transition-all ${
              isCurrentStepComplete()
                ? 'bg-atedo-coral text-[#193250] hover:scale-[1.02] shadow-2xl'
                : 'bg-white/5 text-white/20 cursor-not-allowed opacity-50'
            }`}
          >
            <span className="text-xl">
              {currentSection === SECTIONS.length - 1 && currentQuestionIndex === (section.questions?.length || 0) - 1 
                ? 'Analyse abschliessen' 
                : section.fields ? 'Roadtrip starten' : 'Nächste Frage'}
            </span>
            <div className={`btn-icon-circle ${isCurrentStepComplete() ? 'bg-atedo-navy text-white' : 'bg-white/10 text-white/20'}`}>→</div>
          </button>
        </div>
      </div>
    </div>
  );
};
