import { ShieldCheck } from 'lucide-react';

export default function Footer() {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#02281e] text-white border-t-4 border-brand-accent overflow-hidden relative pt-20 pb-16">
      <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-[400px] h-[400px] bg-brand-accent/5 blur-3xl rounded-full"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center space-y-10">
        
        {/* Concluding pitch block */}
        <div className="space-y-4">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] block">
            El Momento de Actuar es Ahora
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            ¿Vas a seguir buscando en el mercado lo que ya tienes disponible aquí, con calidad garantizada y a un precio justo?
          </h2>
          <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed font-light">
            Tu cocina merece el mejor verde de Ecuador. Tu negocio necesita un proveedor confiable que responda. Tu valioso tiempo vale demasiado para seguir perdiéndolo en madrugones, regateos y bultos de mala calidad.
          </p>
        </div>

        {/* Big CTA */}
        <div className="pt-2">
          <button
            onClick={scrollToOrder}
            className="cursor-pointer inline-flex items-center space-x-3 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold text-xs sm:text-base py-5 px-10 rounded-sm shadow-2xl transition-all duration-200 uppercase tracking-widest"
            id="footer-final-cta-btn"
          >
            <span className="w-2 h-2 rounded-full bg-brand-dark animate-pulse"></span>
            <span>QUIERO MI VERDE FRESCO — CONTACTAR A JENDER AHORA</span>
          </button>
        </div>

        {/* Slogans & Assurances */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center space-x-2 text-slate-300">
            <ShieldCheck className="w-4 h-4 text-brand-accent" />
            <span className="font-bold uppercase tracking-wider">Compra Protegida por Garantía de Devolución</span>
          </div>
          
          <div className="space-y-1 sm:text-right">
            <p className="font-bold text-slate-200 uppercase tracking-wide">VERDE — Frescura garantizada, sabor auténtico, precio justo.</p>
            <p className="text-[10px] text-slate-400">Con David Ganchozo, tu proveedor de absoluta confianza en Ecuador.</p>
          </div>
        </div>

        {/* Copyright or legal */}
        <div className="pt-8 border-t border-white/5 text-[10px] text-slate-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Verde S.A. Todos los derechos reservados. Hecho con orgullo en Ecuador.</p>
        </div>

      </div>
    </footer>
  );
}
