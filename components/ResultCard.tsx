
import React from 'react';
import { AssessmentResult, AssessmentStage } from '../types';
import { CompassChart } from './CompassChart';

interface ResultCardProps {
  results: AssessmentResult;
  onReset: () => void;
}

const StageBadge: React.FC<{ stage: AssessmentStage }> = ({ stage }) => {
  const styles = {
    [AssessmentStage.START]: "bg-atedo-coral/20 text-atedo-coral border-atedo-coral/30",
    [AssessmentStage.PILOT]: "bg-atedo-teal/20 text-atedo-teal border-atedo-teal/30",
    [AssessmentStage.AUTOMATION_READY]: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
  };

  const labels = {
    [AssessmentStage.START]: "Stage: START",
    [AssessmentStage.PILOT]: "Stage: PILOT",
    [AssessmentStage.AUTOMATION_READY]: "Stage: AUTOMATION READY"
  };

  return (
    <div className={`px-6 py-2 rounded-full text-xs font-black border uppercase tracking-widest ${styles[stage]}`}>
      {labels[stage]}
    </div>
  );
};

export const ResultCard: React.FC<ResultCardProps> = ({ results, onReset }) => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Overview Section */}
      <div className="bg-white/5 rounded-[3rem] card-shadow overflow-hidden border border-white/10">
        <div className="md:flex">
          <div className="md:w-1/2 p-10 md:p-16 border-b md:border-b-0 md:border-r border-white/5">
            <div className="flex flex-col space-y-4 mb-8">
              <StageBadge stage={results.stage} />
              <h2 className="text-4xl font-black italic text-white">Ihr Roadtrip-Status</h2>
            </div>
            <p className="text-white/60 mb-12 text-lg leading-relaxed">
              Basierend auf Ihrem Basis-Check haben Sie einen <span className="font-bold text-white italic">Gesamt-Score von {results.total_score}/36</span> erreicht. 
            </p>
            
            <div className="space-y-8">
              <div className="p-8 bg-atedo-navy/40 rounded-3xl border border-white/10">
                <h3 className="font-black italic text-atedo-coral uppercase tracking-widest text-xs mb-3">Status Quo Analyse</h3>
                <p className="text-white/70 leading-relaxed italic">"{results.assumptions_or_gaps}"</p>
              </div>
              
              <div className="grid grid-cols-2 gap-8">
                <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/5">
                  <span className="block text-3xl font-black italic text-white">{results.total_score}</span>
                  <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Total Score</span>
                </div>
                <div className="text-center p-6 bg-white/5 rounded-2xl border border-white/5">
                  <span className="block text-3xl font-black italic text-atedo-teal">
                    {Math.round((results.total_score / 36) * 100)}%
                  </span>
                  <span className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Readiness</span>
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 p-12 bg-atedo-navy flex items-center justify-center min-h-[500px]">
            <CompassChart scores={results.dimension_scores} />
          </div>
        </div>
      </div>

      {/* Opportunities Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white/5 rounded-[2.5rem] card-shadow p-10 border border-white/10 h-full">
          <h3 className="text-2xl font-black italic text-white mb-10 flex items-center">
             <div className="w-10 h-10 rounded-2xl bg-atedo-coral text-[#193250] flex items-center justify-center mr-5 font-black">1</div>
             Opportunities
          </h3>
          <div className="space-y-8">
            {results.top_opportunities.map((opp, i) => (
              <div key={i} className="group p-6 border border-white/5 rounded-3xl hover:border-atedo-coral/30 transition-all bg-atedo-navy/40">
                <div className="text-[10px] font-black text-atedo-coral uppercase tracking-[0.2em] mb-3">{opp.field}</div>
                <h4 className="font-black italic text-white text-xl mb-3">{opp.title}</h4>
                <p className="text-white/50 leading-relaxed mb-4">{opp.description}</p>
                <div className="text-xs text-white/40 italic bg-atedo-navy p-4 rounded-xl border border-white/5">Warum? {opp.reasoning}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 rounded-[2.5rem] card-shadow p-10 border border-white/10 h-full">
          <h3 className="text-2xl font-black italic text-white mb-10 flex items-center">
             <div className="w-10 h-10 rounded-2xl bg-atedo-teal text-[#193250] flex items-center justify-center mr-5 font-black">2</div>
             MVP Roadmap
          </h3>
          <div className="space-y-4">
            {results.next_steps.map((step, i) => (
              <div key={i} className="flex items-start space-x-4 p-6 rounded-3xl border border-white/5 bg-atedo-navy/40 hover:bg-white/10 transition-all">
                <div className="mt-1 flex-shrink-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-black shadow-lg ${
                    step.effort === 'S' ? 'bg-atedo-teal text-[#193250]' : 
                    step.effort === 'M' ? 'bg-atedo-coral text-[#193250]' : 
                    'bg-rose-500 text-white'
                  }`}>
                    {step.effort}
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="text-lg font-black italic text-white">{step.step}</div>
                  <div className="text-sm text-white/50 mt-2"><span className="font-black italic text-white/20 uppercase text-[10px] tracking-widest mr-2">Ziel:</span> {step.goal}</div>
                  <div className="text-[10px] text-white/30 mt-2 italic font-bold">Voraussetzung: {step.requirement}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Governance & CTA Section */}
      <div className="bg-atedo-navy rounded-[3rem] p-10 md:p-20 text-white shadow-2xl relative overflow-hidden border border-white/10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] gradient-atedo rounded-full -mr-64 -mt-64 blur-[100px] opacity-40"></div>
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="text-left">
            <h3 className="text-4xl font-black italic mb-10">Sichere Leitplanken</h3>
            <p className="text-white/50 mb-12 text-lg leading-relaxed italic">Damit Ihr KI-Roadtrip nicht im Graben landet, setzen wir auf pragmatische Governance:</p>
            <ul className="space-y-8">
              {results.governance_flags.map((flag, i) => (
                <li key={i} className="flex items-start space-x-6">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center flex-shrink-0 text-atedo-coral border border-white/10 shadow-inner">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xl font-black italic text-white">{flag.topic}</div>
                    <div className="text-sm text-white/40 mt-2 font-bold uppercase tracking-widest">Massnahme: <span className="text-white/60 normal-case italic font-normal">{flag.measure}</span></div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col space-y-4">
            <button className="btn-atedo btn-light w-full py-6 text-xl">
               <span>{results.cta_primary}</span>
               <div className="btn-icon-circle">→</div>
            </button>
            <button className="btn-atedo border border-white/20 bg-white/5 hover:bg-white/10 w-full py-6 text-xl">
               <span>{results.cta_secondary}</span>
               <div className="btn-icon-circle">→</div>
            </button>
            <button 
              onClick={onReset}
              className="text-white/30 hover:text-white text-sm font-black italic uppercase tracking-widest pt-8 transition-colors"
            >
              Assessment neustarten
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
