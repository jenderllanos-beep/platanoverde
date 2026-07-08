import { ArrowRight, ShieldCheck, Truck, Sparkles, Star, MessageSquare } from 'lucide-react';

interface HeroProps {
  heroImageUrl: string;
}

export default function Hero({ heroImageUrl }: HeroProps) {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-brand-dark text-white overflow-hidden py-16 sm:py-24 lg:py-32 min-h-[90vh] flex items-center border-b-4 border-brand-accent">
      {/* Editorial Watermark background */}
      <div className="absolute top-1/4 right-8 sm:right-16 opacity-5 text-[100px] sm:text-[180px] font-black leading-none pointer-events-none select-none tracking-widest text-white">
        VERDE
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Tagline / Pre-headline */}
            <div className="inline-flex items-center space-x-2 bg-brand-accent/15 text-brand-accent px-4 py-2 rounded-sm border border-brand-accent/30 text-xs sm:text-sm font-bold tracking-[0.25em] uppercase animate-fade-in mx-auto lg:mx-0">
              <Sparkles className="w-4 h-4 text-brand-accent" />
              <span>El Buen Verde de Shushufindi</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
              El Plátano Verde Más Fresco Llega a Tu Casa{' '}
              <span className="text-brand-accent block sm:inline font-black underline decoration-brand-accent decoration-4">
                sin Complicaciones
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-emerald-50 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Calidad de primera, precio justo y entrega garantizada — porque tu cocina y tus clientes merecen lo mejor desde el primer bocado.
            </p>

            {/* WhatsApp Direct Line / Promo Badge */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 text-emerald-300 font-extrabold text-sm sm:text-base uppercase tracking-wider bg-[#033c2e]/90 border-2 border-brand-accent/40 px-6 py-4 rounded-sm w-full sm:w-fit mx-auto lg:mx-0 shadow-2xl select-none">
              <div className="flex items-center space-x-2.5">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25d366] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#25d366]"></span>
                </span>
                <MessageSquare className="w-5 h-5 text-[#25d366] animate-bounce" />
                <span>WhatsApp Directo:</span>
              </div>
              <a 
                href="https://wa.me/593985768314" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-brand-accent text-xl sm:text-2xl font-black tracking-widest hover:text-brand-accent-hover transition-all underline decoration-brand-accent hover:decoration-brand-accent-hover decoration-2 sm:decoration-4 underline-offset-4 bg-black/30 px-4 py-1.5 rounded-sm border border-brand-accent/20 hover:scale-105 transform duration-150"
              >
                0985768314
              </a>
            </div>

            {/* Call to Actions & Direct Signals */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={scrollToOrder}
                className="cursor-pointer w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold text-sm py-4 px-8 rounded-sm shadow-xl hover:shadow-brand-accent/10 active:scale-95 transition-all duration-200 flex items-center justify-center space-x-2.5 group uppercase tracking-widest"
                id="hero-cta-main"
              >
                <span>Quiero Mi Verde Fresco</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  const el = document.getElementById('story-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="cursor-pointer w-full sm:w-auto bg-transparent border border-white/20 hover:border-brand-accent hover:bg-white/5 text-slate-100 font-extrabold text-xs sm:text-sm py-4 px-8 rounded-sm transition-all duration-200 uppercase tracking-widest"
              >
                La Promesa de David
              </button>
            </div>

            {/* Quick Benefits Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-brand-accent/10 p-2 rounded-sm text-brand-accent w-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-100">Garantía Total</span>
                <span className="text-[10px] text-slate-300">Cambio inmediato</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-brand-accent/10 p-2 rounded-sm text-brand-accent w-fit">
                  <Truck className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-100">Envío Directo</span>
                <span className="text-[10px] text-slate-300">A tu puerta sin costo</span>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="bg-brand-accent/10 p-2 rounded-sm text-brand-accent w-fit text-center">
                  <div className="flex text-brand-accent justify-center lg:justify-start">
                    <Star className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                    <Star className="w-3.5 h-3.5 fill-brand-accent text-brand-accent" />
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-100">Precio Justo</span>
                <span className="text-[10px] text-slate-300">Desde $3.00 c/u</span>
              </div>
            </div>
          </div>

          {/* Hero Image Showcase */}
          <div className="lg:col-span-5 relative w-full flex justify-center items-center">
            {/* Visual background frames */}
            <div className="absolute -inset-4 rounded-sm bg-brand-accent/10 blur-2xl opacity-40"></div>
            <div className="relative border-4 border-brand-accent/80 rounded-sm overflow-hidden shadow-2xl w-full max-w-md lg:max-w-none transform hover:scale-[1.01] transition-transform duration-300">
              <img
                src={heroImageUrl}
                alt="El Plátano Verde ecuatoriano más fresco, listo para patacones y bolones"
                referrerPolicy="no-referrer"
                className="w-full h-[320px] sm:h-[420px] object-cover"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent p-6 text-left">
                <p className="text-[10px] font-bold text-brand-accent tracking-widest uppercase mb-1">
                  Cosechado Directamente en Shushufindi
                </p>
                <p className="text-xs sm:text-sm font-semibold text-white">
                  Seleccionado manualmente en su punto idóneo de dureza y frescura.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
