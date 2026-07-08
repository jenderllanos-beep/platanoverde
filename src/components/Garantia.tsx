import { ShieldCheck } from 'lucide-react';

export default function Garantia() {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-brand-gray py-20 sm:py-28 text-brand-text relative overflow-hidden border-b border-gray-200">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 blur-3xl rounded-full"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Guarantee Certificate Border Box */}
        <div className="bg-white border-4 border-double border-brand-accent rounded-sm p-6 sm:p-12 shadow-2xl text-center relative">
          
          {/* Inner shiny badge */}
          <div className="mx-auto w-16 h-16 sm:w-20 sm:h-20 bg-brand-dark rounded-full flex items-center justify-center shadow-lg mb-6 sm:mb-8">
            <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-brand-accent" />
          </div>

          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] block mb-2">
            Compromiso de Honor
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-dark tracking-tight mb-4">
            Garantía Sin Riesgo Total
          </h2>
          <p className="text-brand-dark text-sm sm:text-lg font-bold mb-6 italic underline decoration-brand-accent decoration-2">
            "Tu dinero y tu confianza están totalmente protegidos — punto."
          </p>

          <div className="max-w-2xl mx-auto text-gray-600 text-xs sm:text-sm leading-relaxed space-y-4 text-left font-light">
            <p>
              En <strong>Verde</strong>, la garantía no es una frase bonita escrita en una página web. Es un compromiso real y sincero que David Ganchozo asume personalmente con cada uno de sus clientes.
            </p>
            <p>
              Si por cualquier razón recibes plátanos verdes en mal estado, excesivamente golpeados que los inutilicen, o que claramente no cumplan con las estrictas condiciones de frescura y uniformidad ofrecidas, tienes dos opciones inmediatas:
            </p>
            
            {/* Guarantee Options Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-brand-gray/50 border border-gray-200 p-4 rounded-sm flex space-x-3">
                <span className="text-brand-accent font-bold text-lg">1</span>
                <div>
                  <h4 className="font-bold text-brand-dark text-xs sm:text-sm uppercase tracking-wider">Cambio inmediato</h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">Te reemplazamos el producto por uno excelente, sin costo adicional y con prioridad.</p>
                </div>
              </div>
              
              <div className="bg-brand-gray/50 border border-gray-200 p-4 rounded-sm flex space-x-3">
                <span className="text-brand-accent font-bold text-lg">2</span>
                <div>
                  <h4 className="font-bold text-brand-dark text-xs sm:text-sm uppercase tracking-wider">Devolución de tu dinero</h4>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">Te reembolsamos el monto correspondiente si el cambio no es posible o prefieres anularlo.</p>
                </div>
              </div>
            </div>

            <p className="text-center font-medium text-gray-700 pt-4 leading-relaxed">
              Sin formularios complicados. Sin tener que demostrar nada ni justificarte con explicaciones burocráticas. Solo contáctate directamente con David por WhatsApp, coméntale la situación y tu solución llegará de inmediato.
            </p>
            <p className="text-center text-[10px] text-gray-400 uppercase tracking-widest mt-2">
              Compras con total tranquilidad porque si algo sale mal, ya está resuelto de antemano.
            </p>
          </div>
 
          {/* Certificate signature line */}
          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">Firma de Garantía</span>
              <p className="font-serif italic text-lg text-brand-dark font-extrabold tracking-wide mt-1">David Ganchozo</p>
            </div>
            
            <button
              onClick={scrollToOrder}
              className="cursor-pointer bg-brand-dark hover:bg-brand-dark/90 text-white font-extrabold text-xs sm:text-sm py-4 px-6 rounded-sm uppercase tracking-widest transition-all duration-200"
            >
              Comprar sin riesgo ahora
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
