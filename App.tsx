
import React, { useState, useRef } from 'react';
import { UserInput, AssessmentResult } from './types';
import { analyzeAssessment } from './geminiService';
import { ResultCard } from './components/ResultCard';
import { QuestionForm } from './components/QuestionForm';
import { Header } from './components/Header';
import { Loader } from './components/Loader';

const App: React.FC = () => {
  const [isAssessmentActive, setIsAssessmentActive] = useState(false);
  const [step, setStep] = useState<'landing' | 'form' | 'loading' | 'results'>('landing');
  const [results, setResults] = useState<AssessmentResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const assessmentRef = useRef<HTMLDivElement>(null);

  const handleStartCompass = () => {
    setIsAssessmentActive(true);
    setStep('form');
    setTimeout(() => {
      assessmentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleSubmit = async (input: UserInput) => {
    setStep('loading');
    setError(null);
    try {
      const analysis = await analyzeAssessment(input);
      setResults(analysis);
      setStep('results');
      setTimeout(() => {
        assessmentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      setError('Hoppla, da ist etwas schiefgelaufen. Bitte prüfen Sie Ihre Verbindung.');
      setStep('form');
    }
  };

  const handleReset = () => {
    setResults(null);
    setIsAssessmentActive(false);
    setStep('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-atedo-navy text-white">
      <Header onReset={handleReset} onStartCompass={handleStartCompass} />
      
      {step === 'landing' ? (
        <main className="animate-in fade-in duration-700">
          {/* Hero Section */}
          <section className="relative pt-24 pb-32 overflow-hidden bg-atedo-navy min-h-[80vh] flex items-center">
            {/* Moon Asset Integration */}
            <div className="absolute top-0 right-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
              <img 
                src="https://raw.githubusercontent.com/atedo-ch/ai-maturity-tool-AI-Studio-Push/main/mond-gross-unternehmensentwicklung.png" 
                alt="" 
                className="absolute -top-10 -right-20 md:-top-32 md:-right-40 w-[450px] md:w-[900px] opacity-80 select-none animate-in fade-in zoom-in duration-1000"
              />
            </div>

            <div className="container mx-auto px-4 max-w-6xl text-left relative z-10">
              <div className="mb-6">
                <p className="text-sm font-bold uppercase tracking-widest text-white/70 italic">
                  Unternehmensberatung gepaart mit Hybrid <br/>
                  Intelligence für Dienstleistung, Handel & Industrie
                </p>
              </div>
              <h1 className="text-5xl md:text-7xl font-black italic leading-tight tracking-tight mb-8 max-w-4xl">
                Erfolgreiche KI-Strategie für den <span className="text-atedo-coral">Schweizer Mittelstand</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/80 max-w-2xl leading-relaxed mb-12">
                Entscheidungsfindung auf Basis eigener Daten, strukturiert und nachvollziehbar.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-start gap-4">
                <a 
                  href="#whitepaper"
                  className="btn-atedo btn-light w-full sm:w-auto"
                >
                  <span>Whitepaper herunterladen</span>
                  <div className="btn-icon-circle">→</div>
                </a>
                <button 
                  onClick={handleStartCompass}
                  className="btn-atedo border border-white/30 bg-white/10 hover:bg-white/20 w-full sm:w-auto"
                >
                  <span>KI-Potenziale strukturiert klären</span>
                  <div className="btn-icon-circle">→</div>
                </button>
              </div>
            </div>
          </section>

          {/* Herausforderung Section */}
          <section id="herausforderung" className="py-24 bg-atedo-navy">
            <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-3xl md:text-5xl font-black italic leading-tight mb-16">
                Vom Wunschdenken zur <span className="text-atedo-coral">Wirkung</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-lg leading-relaxed text-left text-white/70">
                <p>
                  Viele Führungskräfte spüren den Druck, sich mit KI zu befassen. Der Markt ist laut, die Versprechen gross. Gleichzeitig fehlt im Alltag oft die Zeit, Chancen sauber von Wunschdenken zu trennen. Entscheidungen werden vertagt oder isoliert getroffen. Das führt zu Unsicherheit und verpasster Wirkung.
                </p>
                <p>
                  Hinzu kommen verteilte Daten, einzelne KI-Experimente in Teams und fehlende Übersicht. Ohne klare Orientierung entstehen Schatten-KI, unkoordinierte Investitionen und Diskussionen auf Bauchgefühl. Die Geschäftsleitung trägt die Verantwortung, benötigt aber eine belastbare Grundlage für strategische Entscheide.
                </p>
              </div>
            </div>
          </section>

          {/* Lösung / Ansatz Section */}
          <section id="ansatz" className="py-24 bg-atedo-navy">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="mb-20 text-center max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-black italic mb-12">KI als Entscheidungsinfrastruktur</h2>
                <div className="space-y-8 text-lg text-white/70 leading-relaxed text-left max-w-3xl mx-auto">
                  <p>
                    Das Whitepaper zeigt, wie Schweizer KMU KI als Entscheidungsinfrastruktur verstehen und nutzen können. Es beschreibt, was es braucht, um bessere Entscheidungen auf Basis eigener Daten zu fällen. Nicht als IT-Projekt, sondern als Führungsaufgabe.
                  </p>
                  <p>
                    Es erklärt, wie eine strukturierte Vorgehensweise aussieht: von der ehrlichen Standortbestimmung über die Identifikation priorisierter Anwendungsfälle bis zur sicheren Umsetzung. Drei Instrumente geben Orientierung: ein <strong className="text-atedo-teal">Kompass</strong> für Klarheit, eine <strong className="text-atedo-teal">Landkarte</strong> für Planung und <strong className="text-atedo-teal">Leitplanken</strong> für Governance.
                  </p>
                  <p>
                    Es wirkt, weil es pragmatisch bleibt. Der Fokus liegt auf heutigen Möglichkeiten, nachvollziehbaren Schritten und der Einbindung von Management und Teams. Entscheidungen werden faktenbasiert, Risiken sichtbar und Investitionen steuerbar.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:bg-white/10 transition-all card-shadow">
                  <h3 className="text-2xl font-bold italic mb-4 text-atedo-teal">Der Kompass</h3>
                  <p className="text-white/60 mb-8">Ehrliche Standortbestimmung zur Schaffung von Klarheit über die aktuelle Daten- und Prozessreife.</p>
                </div>
                <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:bg-white/10 transition-all card-shadow">
                  <h3 className="text-2xl font-bold italic mb-4 text-atedo-teal">Die Landkarte</h3>
                  <p className="text-white/60 mb-8">Identifikation und Priorisierung von Anwendungsfällen mit klarer Umsetzungslogik und Roadmap.</p>
                </div>
                <div className="bg-white/5 p-10 rounded-2xl border border-white/10 hover:bg-white/10 transition-all card-shadow">
                  <h3 className="text-2xl font-bold italic mb-4 text-atedo-teal">Leitplanken</h3>
                  <p className="text-white/60 mb-8">Pragmatische Governance für Vertrauen, Transparenz und sichere Skalierung ohne Bürokratie.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Nutzen Section */}
          <section id="nutzen" className="py-24 bg-atedo-navy">
             <div className="container mx-auto px-4 max-w-6xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                <div>
                  <h2 className="text-4xl font-black italic mb-10">Das erreichen Sie mit uns</h2>
                  <div className="space-y-6 text-xl text-white/80">
                    {[
                      "Klare Entscheidungsgrundlage für KI-Initiativen",
                      "Priorisierte Anwendungsfälle mit Umsetzungslogik",
                      "Gemeinsames Verständnis im Führungsteam"
                    ].map((benefit, i) => (
                      <div key={i} className="flex items-start space-x-4">
                        <div className="mt-2 w-3 h-3 rounded-full bg-atedo-coral flex-shrink-0"></div>
                        <span className="font-bold">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                  <h3 className="text-3xl font-black italic mb-6 text-white">Pragmatismus als Prinzip</h3>
                  <p className="text-lg leading-relaxed text-white/70">
                    Der Fokus liegt auf heutigen Möglichkeiten, nachvollziehbaren Schritten und der Einbindung von Management und Teams. Entscheidungen werden faktenbasiert, Risiken sichtbar und Investitionen steuerbar.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Social Proof Section */}
          <section id="atedo" className="py-24 bg-atedo-navy">
            <div className="container mx-auto px-4 max-w-6xl">
              <div className="flex flex-col md:flex-row items-center gap-16">
                <div className="md:w-1/2">
                  <p className="text-xl text-white/80 leading-relaxed mb-12">
                    atedo begleitet Organisationen im Schweizer Mittelstand bei strategischer Orientierung, Digitalisierung und Change. Der Ansatz ist partnerschaftlich und menschenzentriert. Technologie dient der Entscheidung, nicht umgekehrt.
                  </p>
                  {/* Logo Strip Placeholder */}
                  <div className="flex flex-wrap gap-8 opacity-30 grayscale invert items-center">
                    <div className="h-10 w-24 bg-white rounded-md"></div>
                    <div className="h-8 w-32 bg-white rounded-md"></div>
                    <div className="h-12 w-20 bg-white rounded-md"></div>
                    <div className="h-9 w-28 bg-white rounded-md"></div>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12 bg-white/5 rounded-3xl border border-white/10 italic text-white/60 text-lg leading-relaxed card-shadow">
                  "Das Whitepaper bündelt unsere jahrelange Erfahrung in strukturierter Form und richtet sich explizit an C-Level und Top-Entscheidende, die KI nicht als Hype, sondern als Hebel verstehen wollen."
                </div>
              </div>
            </div>
          </section>

          {/* Abschluss & CTAs Section */}
          <section id="whitepaper" className="py-24 bg-atedo-navy text-white">
            <div className="container mx-auto px-4 max-w-4xl text-center">
              <h2 className="text-4xl md:text-5xl font-black italic mb-12 leading-tight">Sind Sie bereit für eine erfolgreiche Zusammenarbeit?</h2>
              <p className="text-xl text-white/70 mb-16 max-w-2xl mx-auto italic leading-relaxed">
                Wenn Sie KI nicht als Experiment, sondern als Führungsinstrument verstehen wollen, ist dieses Whitepaper ein sinnvoller Einstieg. Für die nächste Stufe bieten wir Orientierung, Reflexion und persönlichen Austausch an.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                <div className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-white/20 transition-all text-left">
                  <h3 className="text-xl font-bold italic mb-4">Wissen vertiefen</h3>
                  <p className="text-sm text-white/40 mb-8 leading-relaxed">Leitfaden zur KI-Strategie lesen und Entscheidungsgrundlagen erhalten.</p>
                  <a href="#" className="btn-atedo btn-light w-full py-4 block text-center">
                    <span>Whitepaper herunterladen</span>
                    <div className="btn-icon-circle">→</div>
                  </a>
                </div>
                <div className="bg-white/5 p-10 rounded-3xl border border-white/10 hover:border-white/20 transition-all text-left">
                  <h3 className="text-xl font-bold italic mb-4">Status Quo prüfen</h3>
                  <p className="text-sm text-white/40 mb-8 leading-relaxed">KI-Potenziale strukturiert klären und eigene Ausgangslage einschätzen.</p>
                  <button onClick={handleStartCompass} className="btn-atedo btn-light w-full py-4 flex justify-between">
                    <span>KI-Compass starten</span>
                    <div className="btn-icon-circle">→</div>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  <button className="btn-atedo border border-white/20 hover:bg-white/10 w-full py-4 flex justify-between">
                    <span>5-Minuten Klärungsgespräch</span>
                    <div className="btn-icon-circle">→</div>
                  </button>
                  <button className="btn-atedo border border-white/20 hover:bg-white/10 w-full py-4 flex justify-between">
                    <span>Strategiegespräch vereinbaren</span>
                    <div className="btn-icon-circle">→</div>
                  </button>
              </div>
              <p className="text-xs text-white/30 mt-12">Hinweis: Ihre Angaben werden gemäss DSG verarbeitet.</p>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-16 bg-atedo-navy text-white/40">
            <div className="container mx-auto px-4 max-w-6xl">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 text-sm">
                  <div className="space-y-4">
                     <p className="font-bold italic text-white">atedo AG</p>
                     <p>Binzstrasse 23<br/>8045 Zürich</p>
                  </div>
                  <div className="space-y-4">
                     <p className="font-bold italic text-white">Standort Sursee</p>
                     <p>Altstadtgasse 1<br/>6210 Sursee</p>
                  </div>
                  <div className="space-y-4">
                     <p className="font-bold italic text-white">Kontakt</p>
                     <p>+41 41 305 05 55<br/>hallo@atedo.ch</p>
                  </div>
                  <div className="space-y-4">
                     <p className="font-bold italic text-white">Legal</p>
                     <a href="#" className="block hover:text-white">Datenschutz</a>
                     <a href="#" className="block hover:text-white">Impressum</a>
                  </div>
               </div>
               <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-xs">
                 <p>&copy; {new Date().getFullYear()} KI-Roadtrip – Eine Initiative für den Schweizer Mittelstand by atedo.</p>
                 <div className="flex space-x-6 mt-4 md:mt-0">
                   {['f', 'in', 'ig', 'x'].map(s => (
                     <div key={s} className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-atedo-navy transition-all cursor-pointer">
                        {s}
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </footer>
        </main>
      ) : (
        <main className="flex-grow pt-12 pb-24 px-4 bg-atedo-navy">
          <div ref={assessmentRef} className="max-w-4xl mx-auto animate-in slide-in-from-bottom-10 duration-700">
            {step === 'form' && <QuestionForm onSubmit={handleSubmit} error={error} />}
            {step === 'loading' && <Loader />}
            {step === 'results' && results && <ResultCard results={results} onReset={handleReset} />}
          </div>
        </main>
      )}
    </div>
  );
};

export default App;
