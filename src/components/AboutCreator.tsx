import { Award, User } from 'lucide-react';

interface AboutCreatorProps {
  portraitUrl: string;
}

export default function AboutCreator({ portraitUrl }: AboutCreatorProps) {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-brand-light py-20 sm:py-28 text-brand-text overflow-hidden relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-5xl mx-auto">
          
          {/* Text Content Column */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/10 border border-brand-accent/25 rounded-sm">
              Garantía de Origen y Calidad
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight leading-tight">
              Sobre David Ganchozo — Tu Proveedor de Confianza
            </h2>
            
            <div className="space-y-4 text-gray-600 text-sm sm:text-base leading-relaxed font-light">
              <p>
                <strong>David Ganchozo</strong> no es un intermediario frío ni un distribuidor masivo más en el mercado. Es una persona que creció con los sabores y aromas de la cocina ecuatoriana en la sangre, que comprende el valor de un buen plátano verde y que decidió comprometerse con esa exigencia como su mayor valor diferencial.
              </p>
              <p>
                David gestiona personalmente todo el ciclo: desde el abastecimiento directo de la cosecha y la minuciosa selección manual de cada pieza, hasta la distribución puntual de cada entrega. No existen capas de intermediación que inflen los precios ni desvíen responsabilidades cuando surge algún imprevisto.
              </p>
              <p className="font-semibold text-brand-text">
                Al comprar con Verde, hablas directamente con David, recibes lo que David escogió con sus propios ojos, y si algo no te convence, David te lo resuelve personalmente con rapidez.
              </p>
              <p>
                Su conocimiento de la tierra, su obsesión con la frescura uniforme y su invariable política de responder personalmente ante cualquier disconformidad hacen de Verde una alternativa insuperable ante cualquier opción genérica del mercado tradicional.
              </p>
            </div>

            {/* Icons indicators */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3">
                <div className="bg-brand-accent/15 text-brand-dark p-2 rounded-sm mt-0.5">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-xs sm:text-sm uppercase tracking-wide">Trato 100% Humano</h4>
                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed font-light">Sin chatbots. Conversación honesta y directa de WhatsApp.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="bg-brand-accent/15 text-brand-dark p-2 rounded-sm mt-0.5">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-xs sm:text-sm uppercase tracking-wide">Selección Rigurosa</h4>
                  <p className="text-[11px] text-gray-400 mt-1 leading-relaxed font-light">Cada racimo se inspecciona meticulosamente antes de empacar.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Portrait frame Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm w-full">
              {/* Decorative framing elements */}
              <div className="absolute -inset-4 bg-brand-accent/20 rounded-sm -rotate-1 -z-10"></div>
              <div className="absolute -inset-4 bg-brand-accent/5 rounded-sm rotate-2 -z-10"></div>
              
              <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-xl p-3">
                <img 
                  src={portraitUrl} 
                  alt="David Ganchozo, seleccionando plátano verde en Ecuador" 
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/5] object-cover rounded-sm"
                />
                
                <div className="p-4 text-center border-t border-gray-50 mt-2">
                  <p className="text-brand-accent text-[10px] uppercase tracking-widest font-extrabold">Selección directa de finca</p>
                  <p className="text-xs sm:text-sm font-bold text-brand-dark mt-1">Garantizando el verdadero sabor ecuatoriano</p>
                </div>
              </div>
            </div>
          </div>

        </div>
        
        {/* Urgency and Scarcity direct box */}
        <div className="mt-20 bg-brand-dark text-white rounded-sm p-8 sm:p-12 max-w-4xl mx-auto shadow-2xl relative overflow-hidden border-l-4 border-brand-accent">
          <div className="absolute -right-20 -bottom-20 w-60 h-60 bg-brand-accent/15 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-accent px-3 py-1.5 bg-brand-accent/10 rounded-sm border border-brand-accent/20">
              ¡Disponibilidad Limitada por Cosecha!
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Suministro Semanal Limitado por Cupo
            </h3>
            <p className="text-emerald-50 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-light">
              El plátano verde fresco no espera. Por su propia naturaleza, posee una ventana ideal entre la cosecha y el consumo. Verde trabaja con lotes limitados que garantizan una frescura óptima.
            </p>
            <p className="text-emerald-100 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-semibold">
              Nuestros cupos semanales de entrega a domicilio para determinadas rutas y zonas de Shushufindi se completan velozmente con los restaurantes y negocios fijos. Si deseas garantizar el suministro en tu cocina hoy, lo más oportuno es contactarnos ahora.
            </p>
            
            <div className="pt-4">
              <button
                onClick={scrollToOrder}
                className="cursor-pointer bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold py-4 px-8 rounded-sm shadow-lg active:scale-95 transition-all text-xs sm:text-sm uppercase tracking-widest"
              >
                Reservar mi cupo semanal ahora
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
