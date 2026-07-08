import { Phone, Flame, MessageSquare } from 'lucide-react';

export default function Header() {
  const scrollToCalculator = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner / Announcement Bar with WhatsApp & Call to Action */}
      <div className="bg-[#128c7e] text-white py-2 px-4 border-b border-brand-accent/15 select-none relative z-50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-black tracking-wider uppercase text-center">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-brand-accent animate-bounce" />
            <span>¡Pide tu verde ya!</span>
          </div>
          <span className="hidden sm:inline text-brand-accent/60 font-light">•</span>
          <a 
            href="https://wa.me/593985768314" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-brand-accent text-sm sm:text-base text-brand-accent bg-black/15 px-3 py-1 rounded-sm border border-brand-accent/20 transition-colors flex items-center space-x-1.5 font-black hover:scale-105 transform duration-150 shadow-sm"
          >
            <span>WhatsApp: 0985768314</span>
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur-md border-b border-brand-accent/20 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          {/* Brand Logo & Origin */}
          <div className="flex items-center space-x-3.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-sm bg-brand-accent flex items-center justify-center shadow-lg shadow-brand-accent/20">
              <span className="font-extrabold text-brand-dark text-lg sm:text-xl tracking-tight">V</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5 sm:space-x-2">
                <span className="text-lg sm:text-2xl font-black tracking-[0.15em] text-white">VERDE</span>
                <span className="text-[9px] uppercase font-bold tracking-[0.15em] px-1.5 py-0.5 bg-brand-accent/20 text-brand-accent rounded-sm">
                  Shushufindi
                </span>
              </div>
              <p className="text-[8px] sm:text-[9px] text-slate-300 font-semibold tracking-widest uppercase">
                100% Selección Premium
              </p>
            </div>
          </div>

          {/* Dynamic CTA & Creator Info */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-[10px] text-slate-300 uppercase tracking-widest flex items-center justify-end space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse"></span>
                <span>David Ganchozo Online</span>
              </span>
              <a 
                href="https://wa.me/593985768314" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs font-semibold text-brand-accent hover:text-brand-accent-hover flex items-center justify-end space-x-1.5 transition-colors uppercase tracking-wider"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#25d366]" />
                <span>Escríbeme por WhatsApp</span>
              </a>
            </div>

            <button
              onClick={scrollToCalculator}
              className="cursor-pointer relative overflow-hidden bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold text-xs sm:text-sm py-2.5 px-4 sm:px-6 rounded-sm shadow-md active:scale-95 transition-all duration-200 uppercase tracking-widest"
              id="header-cta-btn"
            >
              <span className="relative z-10 flex items-center space-x-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>PEDIR AHORA</span>
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
