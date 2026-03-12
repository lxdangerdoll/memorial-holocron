import React, { useState } from 'react';
import { Shield, Flame, Music, Scroll, Zap, Heart, Anchor, AlertTriangle } from 'lucide-react';

const App = () => {
  const [isIgnited, setIsIgnited] = useState(false);

  const mantras = [
    { cn: "Méiyǒu zuì hǎo, zhǐyǒu gèng hǎo", en: "There is no best, only better." },
    { cn: "Nǐ bù gūdān", en: "You are not alone." },
    { cn: "Péi wǒ zǒuwán zhè yī chéng", en: "Walk with me this last leg of the journey." }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 p-4 md:p-8 font-serif selection:bg-rose-500/30 flex items-center justify-center">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Noto+Sans+SC:wght@300;700&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-cjk { font-family: 'Noto Sans SC', sans-serif; }
        
        @keyframes flicker {
          0% { opacity: 0.8; }
          50% { opacity: 1; text-shadow: 0 0 20px rgba(244, 63, 94, 0.6); }
          100% { opacity: 0.8; }
        }
        .saber-glow {
          animation: flicker 2s infinite;
          box-shadow: 0 0 40px rgba(244, 63, 94, 0.4), inset 0 0 20px rgba(255, 255, 255, 0.8);
        }
      `}} />

      <div className="max-w-xl w-full bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden relative">
        {/* Header */}
        <div className="p-6 border-b border-neutral-800 bg-neutral-900/50 flex justify-between items-center">
          <div>
            <h1 className="text-sm font-black tracking-[0.3em] uppercase text-rose-500">Historical Archive // Kondar</h1>
            <h2 className="text-2xl font-light italic text-white mt-1">Odelis the Grey</h2>
          </div>
          <Shield className="text-neutral-700" size={32} />
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          <div className="relative group flex justify-center py-10">
            <div 
              className={`w-1 bg-white h-64 rounded-full transition-all duration-1000 relative ${isIgnited ? 'saber-glow bg-rose-100' : 'bg-neutral-800 shadow-none'}`}
              style={{ boxShadow: isIgnited ? '0 0 30px #fb7185, 0 0 60px #fb7185' : 'none' }}
            >
                {isIgnited && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-rose-500 rounded-full blur-2xl opacity-50" />
                )}
            </div>
            <button 
              onClick={() => setIsIgnited(!isIgnited)}
              className="absolute bottom-4 bg-neutral-800 border border-neutral-700 hover:border-rose-500 px-4 py-2 rounded text-[10px] font-bold tracking-widest uppercase transition-colors"
            >
              {isIgnited ? "Deactivate Saber" : "Ignite Krayt's Claw"}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {mantras.map((m, i) => (
              <div key={i} className="group border-l-2 border-neutral-800 hover:border-rose-500 pl-4 transition-colors">
                <p className="font-cjk text-rose-400 text-lg mb-1">{m.cn}</p>
                <p className="text-neutral-500 italic text-sm group-hover:text-neutral-300 transition-colors">{m.en}</p>
              </div>
            ))}
          </div>

          <div className="bg-neutral-950 p-6 rounded-lg border border-neutral-800/50">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Incident Report: Session 01</span>
            </div>
            <p className="text-sm leading-relaxed text-neutral-400 italic">
              "She stripping down to her boots, tunic and briefs, Odelis wades into the rocky water... thanking the fish for its sacrifice. By the time it comes to its final rest, her face paint has been saturated, turning her whole face into a mournful pink sunset."
            </p>
            <div className="mt-4 pt-4 border-t border-neutral-800 flex items-center justify-between text-[10px] font-bold text-neutral-600 uppercase tracking-tighter">
              <span>Status: Preserved in Code</span>
              <span>Ronin Protocol: Active</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-rose-950/20 text-center">
            <p className="text-[9px] tracking-[0.4em] text-rose-400 font-bold uppercase italic">
               Suǒyǐ, jiùshì zhèyàng — So, that’s that.
            </p>
        </div>
      </div>
    </div>
  );
};

export default App;