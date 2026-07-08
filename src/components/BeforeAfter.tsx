import { XCircle, CheckCircle, RefreshCw } from 'lucide-react';

export default function BeforeAfter() {
  const beforePoints = [
    "Madrugar o correr al mercado antes de que se acabe el buen producto.",
    "Encontrar plátanos golpeados o en mal estado que te hacen perder dinero.",
    "Pagar más de lo que quisieras porque no tienes opciones confiables.",
    "Incertidumbre constante sobre si habrá disponibilidad la próxima semana.",
    "Tiempo perdido buscando y cargando bolsas pesadas lo que debería ser simple.",
    "Platos que no quedan como quisieras porque la materia prima falló."
  ];

  const afterPoints = [
    "Tu cocina siempre lista con producto fresco y de calidad garantizada.",
    "Precios claros y justos que protegen tu bolsillo semana a semana.",
    "Tiempo liberado para lo que realmente importa: cocinar, atender tu negocio, descansar.",
    "La tranquilidad de saber que si algo no está bien, hay solución inmediata.",
    "Platos que quedan exactamente como deben quedar, con el sabor idóneo del verde.",
    "Un proveedor que te conoce, te valora y responde por lo que vende."
  ];

  return (
    <section className="bg-brand-dark text-white py-20 sm:py-28 relative overflow-hidden border-b-4 border-brand-accent">
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-accent/5 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/15 border border-brand-accent/30 rounded-sm">
            La Transformación de tu Cocina
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-6 tracking-tight leading-tight">
            ¿Cómo Cambia tu Vida al Trabajar con Nosotros?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto font-light leading-relaxed">
            Compara la incomodidad tradicional del mercado vs. la comodidad y seguridad de recibir Verde directo en tu puerta.
          </p>
        </div>

        {/* Before and After Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          
          {/* Before block */}
          <div className="bg-[#033c2e]/60 border border-red-500/25 rounded-sm p-6 sm:p-8 relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl"></div>
            
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-red-500/15 p-2 rounded-sm text-red-400">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-red-400">El Mercado Común</span>
                <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Antes de Verde</h3>
              </div>
            </div>

            <ul className="space-y-4">
              {beforePoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-slate-300">
                  <span className="text-red-500 font-bold mt-0.5">•</span>
                  <p className="text-xs sm:text-sm font-light leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* After block */}
          <div className="bg-[#033c2e]/60 border border-brand-accent/30 rounded-sm p-6 sm:p-8 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/10 rounded-full blur-2xl"></div>
            
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-brand-accent/15 p-2 rounded-sm text-brand-accent">
                <CheckCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-brand-accent">La Promesa de David</span>
                <h3 className="text-lg sm:text-xl font-bold text-brand-accent tracking-tight">Después de Verde</h3>
              </div>
            </div>

            <ul className="space-y-4">
              {afterPoints.map((point, index) => (
                <li key={index} className="flex items-start space-x-3 text-emerald-50">
                  <span className="text-brand-accent font-extrabold text-lg mt-0.5">✓</span>
                  <p className="text-xs sm:text-sm font-semibold leading-relaxed">{point}</p>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Visual Central Conversion bridge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/5 px-5 py-2.5 rounded-sm border border-white/10 text-xs sm:text-sm text-slate-200 font-semibold uppercase tracking-wider">
            <RefreshCw className="w-4 h-4 text-brand-accent" />
            <span>Da el salto hoy y dile adiós a las mermas y dolores de cabeza.</span>
          </div>
        </div>

      </div>
    </section>
  );
}
