
import React from 'react';
import { Download, Share2, Award, Printer, ShieldCheck, BookOpen } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateViewProps {
  certificate: Certificate;
}

// --- Styles for Advanced Animations ---
const styleTag = `
  @keyframes shimmer {
    0% { transform: translateX(-150%) skewX(-25deg); }
    50% { transform: translateX(0%) skewX(-25deg); }
    100% { transform: translateX(150%) skewX(-25deg); }
  }
  @keyframes rotate-shine {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes draw {
    from { stroke-dashoffset: 1000; }
    to { stroke-dashoffset: 0; }
  }
  .holographic-shine {
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      135deg, 
      rgba(255,255,255,0) 30%, 
      rgba(255,255,255,0.7) 50%, 
      rgba(255,255,255,0) 70%
    );
    animation: shimmer 4s infinite linear;
    pointer-events: none;
  }
  .draw-path {
    stroke-dasharray: 1000;
    stroke-dashoffset: 1000;
    animation: draw 2.5s cubic-bezier(0.25, 1, 0.5, 1) forwards;
  }
  .paper-texture {
    background-color: #fffcf5;
    background-image: url("data:image/svg+xml,%3Csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise' x='0' y='0'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.12'/%3E%3C/svg%3E");
  }
  /* Subtle vignette overlay */
  .paper-vignette {
    background: radial-gradient(circle at center, transparent 40%, rgba(180, 160, 120, 0.25) 100%);
  }
  /* Print Specifics */
  @media print {
    body * { visibility: hidden; }
    #certificate-container, #certificate-container * { visibility: visible; }
    #certificate-container { position: absolute; left: 0; top: 0; width: 100%; margin: 0; box-shadow: none; transform: none !important; }
    .no-print { display: none !important; }
  }
`;

// --- Sub-components ---

const CornerFlourish: React.FC<{ rotation?: number; className?: string }> = ({ rotation = 0, className }) => (
  <svg 
    viewBox="0 0 100 100" 
    className={`absolute w-24 h-24 sm:w-32 sm:h-32 text-brand-900/80 pointer-events-none ${className}`}
    style={{ transform: `rotate(${rotation}deg)` }}
  >
    <path d="M5,5 L5,40 Q5,70 35,70 L70,70" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="draw-path" />
    <path d="M12,12 L12,35 Q12,55 35,55 L60,55" fill="none" stroke="currentColor" strokeWidth="1.5" className="draw-path" style={{ animationDelay: '0.3s' }} />
    <path d="M19,19 L19,30 Q19,40 30,40 L50,40" fill="none" stroke="currentColor" strokeWidth="1" className="draw-path" style={{ animationDelay: '0.5s' }} />
    <circle cx="5" cy="5" r="4" fill="currentColor" className="animate-ping opacity-75" style={{ animationDuration: '3s' }} />
    <circle cx="5" cy="5" r="4" fill="currentColor" />
  </svg>
);

const Signature: React.FC<{ variant: 'A' | 'B' }> = ({ variant }) => {
  const pathA = "M10,30 Q30,5 50,30 T90,30 T130,20 T160,40 M20,35 Q40,50 60,35";
  const pathB = "M10,25 Q30,40 50,10 T90,20 T120,10 M15,30 Q30,10 50,30";
  return (
    <svg width="140" height="50" viewBox="0 0 180 60" className="opacity-80">
      <path d={variant === 'A' ? pathA : pathB} fill="none" stroke="#000066" strokeWidth="2" strokeLinecap="round" className="draw-path" style={{ animationDuration: '4s' }} />
    </svg>
  );
};

const Barcode: React.FC<{ value: string }> = ({ value }) => {
  const generateBars = (str: string) => {
    let bars = [];
    let hash = 0;
    for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
    for (let i = 0; i < 40; i++) bars.push((Math.abs(hash >> i) % 3) + 1);
    return bars;
  };
  return (
    <div className="flex flex-col items-end">
      <div className="flex items-end h-8 gap-[1px] opacity-80">
        <div className="bg-black w-1 h-full"></div>
        <div className="bg-white w-0.5 h-full"></div>
        {generateBars(value).map((w, i) => (
          <div key={i} className="bg-black" style={{ width: `${w}px`, height: '100%' }}></div>
        ))}
        <div className="bg-white w-0.5 h-full"></div>
        <div className="bg-black w-1 h-full"></div>
      </div>
      <span className="font-mono text-[8px] tracking-[0.2em] mt-1 text-gray-500 uppercase">{value}</span>
    </div>
  );
};

const QRCode: React.FC = () => (
  <div className="w-16 h-16 bg-white p-1 relative border border-gray-200 shadow-sm">
    <div className="absolute top-0.5 left-0.5 w-3.5 h-3.5 border-2 border-black flex items-center justify-center"><div className="w-1.5 h-1.5 bg-black"></div></div>
    <div className="absolute top-0.5 right-0.5 w-3.5 h-3.5 border-2 border-black flex items-center justify-center"><div className="w-1.5 h-1.5 bg-black"></div></div>
    <div className="absolute bottom-0.5 left-0.5 w-3.5 h-3.5 border-2 border-black flex items-center justify-center"><div className="w-1.5 h-1.5 bg-black"></div></div>
    <div className="grid grid-cols-4 grid-rows-4 gap-[1px] mt-[1px] ml-[1px] w-full h-full p-1">
       {Array.from({ length: 16 }).map((_, i) => <div key={i} className={`w-full h-full ${Math.random() > 0.4 ? 'bg-black' : 'transparent'}`}></div>)}
    </div>
  </div>
);

const GoldSeal = () => (
  <div className="relative w-40 h-40 flex items-center justify-center group">
    <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-600 via-yellow-200 to-yellow-700 shadow-xl border-[3px] border-yellow-800 overflow-hidden">
      <div className="holographic-shine"></div>
    </div>
    <div className="relative z-10 w-32 h-32 rounded-full border-[2px] border-dashed border-yellow-900/30 flex items-center justify-center bg-gradient-to-tl from-yellow-300 via-yellow-100 to-yellow-400 shadow-inner">
      <div className="text-center flex flex-col items-center transform transition-transform duration-500 group-hover:scale-105">
        <Award className="w-10 h-10 text-yellow-900 drop-shadow-sm mb-1" />
        <div className="text-[9px] font-black text-yellow-900 uppercase tracking-[0.25em] font-serif">Maneply</div>
        <div className="text-[7px] font-bold text-yellow-800 uppercase tracking-wider my-0.5">Verified</div>
        <div className="flex items-center gap-1 mt-1 opacity-70">
           <div className="h-[1px] w-4 bg-yellow-900"></div>
           <div className="text-[6px] font-black text-yellow-900">LIBERIA</div>
           <div className="h-[1px] w-4 bg-yellow-900"></div>
        </div>
      </div>
    </div>
    <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1 z-0">
       <div className="w-8 h-14 bg-gradient-to-b from-yellow-600 to-yellow-800 -rotate-12 origin-top clip-ribbon shadow-md"></div>
       <div className="w-8 h-14 bg-gradient-to-b from-yellow-700 to-yellow-900 rotate-12 origin-top clip-ribbon shadow-md"></div>
    </div>
    <style>{`.clip-ribbon { clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%); }`}</style>
  </div>
);

// --- Main Component ---

export const CertificateView: React.FC<CertificateViewProps> = ({ certificate }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 bg-gray-900 min-h-screen overflow-y-auto">
      <style>{styleTag}</style>
      
      <div 
        id="certificate-container"
        className="relative w-full max-w-4xl bg-[#FFFCF5] text-gray-900 shadow-2xl overflow-hidden rounded-sm transition-transform duration-700 hover:scale-[1.005] mx-auto" 
        style={{ aspectRatio: '1.414/1', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}
      >
        
        <div className="absolute inset-0 paper-texture opacity-60 pointer-events-none z-0"></div>
        <div className="absolute inset-0 paper-vignette pointer-events-none z-0"></div>
        
        <div className="absolute inset-0 pointer-events-none z-10 p-6 sm:p-10">
           <div className="relative w-full h-full border-4 border-double border-brand-900/20">
             <CornerFlourish className="top-0 left-0" />
             <CornerFlourish className="top-0 right-0" rotation={90} />
             <CornerFlourish className="bottom-0 right-0" rotation={180} />
             <CornerFlourish className="bottom-0 left-0" rotation={270} />
           </div>
        </div>

        <div className="relative z-20 flex flex-col h-full p-12 sm:p-24 justify-between">
          
          {/* Header */}
          <div className="text-center mt-2">
             <div className="flex items-center justify-center gap-4 mb-6 opacity-90">
               <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-brand-900 to-transparent"></div>
               <span className="font-serif font-bold tracking-[0.3em] text-[10px] sm:text-xs uppercase text-brand-800">Maneply E-Learning Hub</span>
               <div className="h-[1px] w-24 bg-gradient-to-l from-transparent via-brand-900 to-transparent"></div>
             </div>
             <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-brand-900 tracking-tight mb-3 drop-shadow-sm" style={{ fontFamily: '"Times New Roman", serif' }}>
               Certificate
             </h1>
             <p className="text-xl sm:text-2xl text-brand-700 font-serif italic tracking-wide">of Completion</p>
          </div>

          {/* Student & Course Info */}
          <div className="text-center relative py-4 flex-1 flex flex-col justify-center">
             <p className="text-gray-500 font-serif italic text-lg mb-4">This verifies that</p>
             <div className="relative inline-block mb-6 px-12 py-2">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl text-gray-900 font-serif italic relative z-10" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 0px rgba(0,0,0,0.05)' }}>
                  {certificate.studentName}
                </h2>
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-brand-900 opacity-30"></div>
             </div>
             <p className="text-gray-500 font-serif italic text-lg mb-4">has successfully completed the course</p>
             <h3 className="text-2xl sm:text-3xl lg:text-4xl text-brand-900 font-bold uppercase tracking-wider max-w-3xl mx-auto leading-tight font-sans">
               {certificate.courseTitle}
             </h3>
          </div>

          {/* Footer Grid */}
          <div className="flex flex-row justify-between items-end mt-4 relative">
            <div className="text-left w-1/3 pl-2">
               <div className="flex items-center gap-3 mb-2">
                 <QRCode />
                 <div className="flex flex-col justify-center">
                    <p className="text-[8px] uppercase font-bold text-gray-400 tracking-widest mb-0.5">Validation ID</p>
                    <p className="text-[9px] text-brand-800 font-mono bg-brand-50 px-1 py-0.5 rounded border border-brand-100">{certificate.verificationCode}</p>
                 </div>
               </div>
               <div className="text-xs text-gray-400 font-serif italic">
                 Issued on {certificate.issueDate}
               </div>
            </div>

            <div className="w-1/3 flex justify-center -mb-10 relative z-30">
               <GoldSeal />
            </div>

            <div className="text-right w-1/3 flex flex-col items-end pr-2">
               <div className="flex gap-6 mb-4">
                 <div className="flex flex-col items-center">
                    <Signature variant="A" />
                    <div className="w-24 h-[1px] bg-gray-400 mt-1"></div>
                    <p className="text-[8px] font-bold text-gray-500 uppercase tracking-wider mt-1">Director</p>
                 </div>
                 <div className="flex flex-col items-center hidden sm:flex">
                    <Signature variant="B" />
                    <div className="w-24 h-[1px] bg-gray-400 mt-1"></div>
                    <p className="text-[8px] font-bold text-gray-500 uppercase tracking-wider mt-1">Instructor</p>
                 </div>
               </div>
               <Barcode value={certificate.id} />
            </div>
          </div>

          {/* Accreditation Footer */}
          <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex items-center gap-2">
                <ShieldCheck size={20} className="text-brand-900" />
                <div className="text-[8px] uppercase font-bold tracking-wider text-brand-900">
                   Accredited by<br/>Ministry of Education
                </div>
             </div>
             <div className="h-6 w-[1px] bg-gray-300"></div>
             <div className="flex items-center gap-2">
                <BookOpen size={20} className="text-brand-900" />
                <div className="text-[8px] uppercase font-bold tracking-wider text-brand-900">
                   ISO 9001:2015<br/>Certified Quality
                </div>
             </div>
          </div>

        </div>
      </div>

      <div className="mt-8 flex gap-4 animate-fade-in-up no-print">
        <button onClick={handlePrint} className="bg-accent-gold text-brand-900 px-6 py-3 rounded-full font-bold shadow-lg shadow-yellow-500/20 hover:bg-yellow-400 hover:scale-105 transition-all flex items-center gap-2">
           <Printer size={20} /> Print / Save PDF
        </button>
        <button className="bg-white/10 backdrop-blur text-white border border-white/20 px-6 py-3 rounded-full font-bold shadow-lg hover:bg-white/20 hover:scale-105 transition-all flex items-center gap-2">
           <Share2 size={20} /> Share Link
        </button>
      </div>

    </div>
  );
};
