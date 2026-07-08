import { AlertTriangle, ShieldAlert, Clock, Coins, UserX } from 'lucide-react';

export default function Problem() {
  const scrollToCalculator = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-brand-light py-20 sm:py-28 text-brand-text overflow-hidden relative border-b border-gray-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-red-600 uppercase tracking-[0.3em] px-4 py-2 bg-red-50 border border-red-100 rounded-sm">
            La Realidad del Mercado Actual
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mt-6 tracking-tight leading-tight">
            El Dolor de Cabeza al Comprar Verde en Canales Tradicionales
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-4 max-w-xl mx-auto font-light leading-relaxed">
            Si dependes del plátano verde para alimentar a tu familia o mantener a flote tu negocio, seguro te identificarás con estos obstáculos diarios.
          </p>
        </div>

        {/* Narrative & Emotional Pain Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Column */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-brand-text border-l-4 border-brand-accent pl-4">
              ¿Te suena familiar alguna de estas situaciones?
            </h3>
            
            <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base font-light">
              <p>
                ¿Cuántas veces has llegado al mercado y encontrado plátanos verdes amarillentos, golpeados o que al segundo día ya no sirven para nada?
              </p>
              <p>
                ¿O has tenido que recorrer tres puestos distintos buscando un verde que realmente valga la pena, mientras el tiempo se te escapa y el dinero también?
              </p>
              <p>
                Si tienes un restaurante, un puesto de comida o simplemente cocinas para tu familia, sabes exactamente de qué hablamos. El plátano verde es la base de decenas de platos que definen nuestra cocina. Un patacón bien hecho, un caldo de bola contundente, un tigrillo que te haga cerrar los ojos de gusto… todo empieza con un buen verde.
              </p>
              <p className="font-semibold text-brand-text">
                Pero encontrarlo consistentemente, a buen precio y sin tener que luchar por ello se ha vuelto más complicado de lo que debería.
              </p>
              <div className="bg-brand-gray border-l-4 border-brand-accent p-5 rounded-sm text-gray-800 text-xs sm:text-sm font-normal leading-relaxed">
                <span className="font-bold text-brand-dark block mb-1">El problema no eres tú.</span> El problema es un mercado informal donde abunda el producto mediocre, donde nadie garantiza la frescura, y donde esa incertidumbre te cuesta dinero, tiempo y reputación.
              </div>
            </div>
            
            <div className="pt-4">
              <button
                onClick={scrollToCalculator}
                className="cursor-pointer inline-flex items-center space-x-2 text-brand-dark hover:text-brand-accent font-extrabold transition-all text-xs sm:text-sm uppercase tracking-widest"
              >
                <span>¡Ya es suficiente! Conoce la solución de Verde</span>
                <span className="text-base">➔</span>
              </button>
            </div>
          </div>

          {/* Contrast Card Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-gray-200 rounded-sm p-6 sm:p-8 shadow-md">
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-red-600 mb-6 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-500" />
                <span>Riesgos de Comprar en la Calle</span>
              </h4>

              <div className="space-y-6">
                {/* Pain point 1 */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-red-50 text-red-500 p-2 rounded-sm mt-0.5">
                    <ShieldAlert className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-text text-sm sm:text-base uppercase tracking-wide">Materia prima dañada o madura</h5>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                      Fruta golpeada, con mermas invisibles por dentro que descubres únicamente cuando ya las estás pelando en la cocina.
                    </p>
                  </div>
                </div>

                {/* Pain point 2 */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-red-50 text-red-500 p-2 rounded-sm mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-text text-sm sm:text-base uppercase tracking-wide">Tiempo perdido en búsqueda</h5>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                      Luchar con el tráfico, recorrer pasillos húmedos buscando puestos confiables y cargando bultos pesados.
                    </p>
                  </div>
                </div>

                {/* Pain point 3 */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-red-50 text-red-500 p-2 rounded-sm mt-0.5">
                    <Coins className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-text text-sm sm:text-base uppercase tracking-wide">Precios variables sin garantía</h5>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                      Cobros informales e inestables, y si te sale un lote dañado, ningún comerciante tradicional te va a reponer el producto.
                    </p>
                  </div>
                </div>

                {/* Pain point 4 */}
                <div className="flex items-start space-x-3.5">
                  <div className="bg-red-50 text-red-500 p-2 rounded-sm mt-0.5">
                    <UserX className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-brand-text text-sm sm:text-base uppercase tracking-wide">Inconsistencia de stock</h5>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                      Hoy hay plátano de buen calibre y mañana solo tienen saldos de baja calidad. Tu menú depende puramente del azar.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
