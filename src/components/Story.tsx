import { Heart, Quote } from 'lucide-react';

interface StoryProps {
  davidPortraitUrl: string;
}

export default function Story({ davidPortraitUrl }: StoryProps) {
  const scrollToOrder = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="story-section" className="relative bg-brand-dark text-white py-20 sm:py-28 overflow-hidden border-b-4 border-brand-accent">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-brand-accent/10 blur-3xl rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative">
              {/* Outer frame */}
              <div className="absolute -inset-2 bg-brand-accent/25 rounded-sm blur-lg opacity-40"></div>
              
              {/* Frame */}
              <div className="relative bg-brand-dark border-4 border-brand-accent rounded-sm overflow-hidden p-3 max-w-sm sm:max-w-md shadow-2xl">
                <img
                  src={davidPortraitUrl}
                  alt="David Ganchozo, fundador de Verde"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-square object-cover rounded-sm"
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 inset-x-6 bg-brand-dark/95 backdrop-blur border border-brand-accent/20 rounded-sm p-4 text-center">
                  <p className="text-brand-accent text-xs uppercase tracking-widest font-extrabold">David Ganchozo</p>
                  <p className="text-slate-300 text-[10px] uppercase font-semibold tracking-wider mt-1">Fundador de Verde & Creador de la Promesa</p>
                </div>
              </div>
            </div>
            
            {/* Short Emotional Callout */}
            <div className="mt-6 text-center max-w-sm">
              <p className="italic text-slate-300 text-xs sm:text-sm">
                "No vendemos simplemente plátano verde; entregamos el respeto y el orgullo de nuestra tierra."
              </p>
            </div>
          </div>

          {/* Narrative Story Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] flex items-center space-x-1.5">
                <Heart className="w-4 h-4 text-brand-accent fill-brand-accent animate-pulse" />
                <span>La Historia Detrás de Verde</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                El respeto por la comida comienza en la selección
              </h2>
            </div>

            <div className="relative">
              {/* Giant elegant background Quote Mark */}
              <Quote className="absolute -top-6 -left-6 w-16 h-16 text-emerald-800/20 -z-10" />
              
              <div className="space-y-4 text-emerald-50 text-sm sm:text-base leading-relaxed font-light">
                <p>
                  David Ganchozo creció viendo a su madre escoger cada plátano verde con una paciencia que él, de niño, no entendía del todo.
                </p>
                <p>
                  Ella lo alzaba, lo miraba contra la luz, lo pellizcaba con cuidado, lo olía. Rechazaba tres antes de quedarse con uno. Y cuando la masa del caldo de bola quedaba perfecta —suave por dentro, con ese sabor profundo que solo da el verde en su punto exacto— David entendió que esa selección no era exageración. Era respeto. Respeto por la comida, por la familia, por el esfuerzo que cuesta cada peso que se gasta.
                </p>
                <p>
                  Con el tiempo, David se dio cuenta de que ese nivel de cuidado era exactamente lo que faltaba en el mercado. No hay nadie que te garantice que el verde que compras hoy es igual de bueno que el de la semana pasada. No hay nadie que se comprometa con tu cocina como si fuera la suya propia.
                </p>
                <div className="text-white font-medium italic bg-white/5 border-l-4 border-brand-accent p-5 rounded-sm">
                  Eso lo llevó a crear <strong className="text-brand-accent font-bold">Verde</strong>: no solo un producto, sino una promesa. La promesa de que cada plátano que llega a tus manos fue seleccionado con los mismos ojos que su madre usaba en aquel mercado de su infancia. Con criterio, con honestidad y con el orgullo de quien sabe lo que significa cocinar bien en Shushufindi.
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={scrollToOrder}
                className="cursor-pointer bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold py-4 px-8 rounded-sm shadow-lg hover:shadow-brand-accent/10 active:scale-95 transition-all text-xs sm:text-sm uppercase tracking-widest"
              >
                Hacer un pedido garantizado hoy
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
