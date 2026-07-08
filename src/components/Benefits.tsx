import { 
  Sparkles, 
  Coins, 
  Calendar, 
  ChefHat, 
  Truck, 
  Layers, 
  UserCheck, 
  ShieldCheck, 
  Award 
} from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      id: 1,
      title: "1. Frescura garantizada",
      description: "Cada plátano verde pasa por un riguroso proceso de selección antes de salir. Sin golpes ni manchas excesivas. Lo que recibes es fruta en su punto óptimo de cosecha.",
      icon: Sparkles,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 1: Selección"
    },
    {
      id: 2,
      title: "2. Ahorro real en cada compra",
      description: "Con precios accesibles desde $3.00 y descuentos progresivos por volumen, tu presupuesto rinde más. Si tienes un negocio o cocinas en cantidad, el ahorro mensual es gigante.",
      icon: Coins,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 2: Ahorro"
    },
    {
      id: 3,
      title: "3. Suministro constante",
      description: "Olvídate de la inconsistencia del mercado. Con Verde, cuentas con suministro disponible de manera regular para que nunca tengas que improvisar ni cambiar el menú del día.",
      icon: Calendar,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 3: Logística"
    },
    {
      id: 4,
      title: "4. Versatilidad en tu cocina",
      description: "Patacones, caldo de bola, tigrillo, chifles, bolón de queso o seco de pollo... nuestro plátano verde está en el punto justo para freír, cocer, asar o moler.",
      icon: ChefHat,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 4: Calidad"
    },
    {
      id: 5,
      title: "5. Entrega directa gratuita",
      description: "En pedidos que superen el monto mínimo establecido, el producto llega directamente a tu casa, restaurante o tienda. Sin filas, sin taxis y sin cargar bultos pesados.",
      icon: Truck,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 5: Distribución"
    },
    {
      id: 6,
      title: "6. Precio claro y transparente",
      description: "Sin precios abusivos que cambian según quién pregunte. $3.50 la presentación estándar, con opciones de ahorro desde $3.00 para compras frecuentes. Claridad total.",
      icon: Layers,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 6: Transparencia"
    },
    {
      id: 7,
      title: "7. Relación directa con David",
      description: "Tratas directamente con David Ganchozo, el selector y distribuidor. Sin intermediarios que inflen los precios, con una atención humana que responde por cada entrega.",
      icon: UserCheck,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 7: Confianza"
    },
    {
      id: 8,
      title: "8. Garantía real, sin excusas",
      description: "Si algún plátano verde llega en mal estado, te lo cambiamos de inmediato o te devolvemos el dinero. Sin burocracia, sin demoras y sin hacerte sentir que el problema es tuyo.",
      icon: ShieldCheck,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 8: Respaldo"
    },
    {
      id: 9,
      title: "9. Recompensas por fidelidad",
      description: "Reconocemos tu lealtad comercial. Mientras más compras frecuentes hagas con Verde, accedes a ofertas exclusivas, promociones periódicas y precios preferenciales.",
      icon: Award,
      color: "text-brand-dark bg-emerald-100",
      step: "Paso 9: Fidelidad"
    }
  ];

  const scrollToCalculator = () => {
    const el = document.getElementById('order-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-brand-gray/40 py-20 sm:py-28 text-brand-text overflow-hidden relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/10 border border-brand-accent/25 rounded-sm">
            ¿Por qué elegirnos?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mt-6 tracking-tight">
            Presentamos la Experiencia <span className="text-brand-accent">VERDE</span>
          </h2>
          <p className="text-base sm:text-lg font-bold text-gray-700 mt-2 tracking-wide uppercase">
            Plátano Verde Fresco, Seleccionado y Entregado con Garantía Total
          </p>
          <p className="text-gray-500 text-sm sm:text-base mt-3 max-w-2xl mx-auto font-light leading-relaxed">
            Creado para amas de casa con tiempo valioso, dueños de restaurantes y tiendas que no pueden arriesgar su reputación ni su menú diario.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => {
            const IconComponent = benefit.icon;
            return (
              <div 
                key={benefit.id}
                className="bg-white border border-gray-100 rounded-sm p-8 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-center"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-5 h-5 text-brand-dark" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-brand-text uppercase tracking-wide">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>
                <div className="text-brand-accent font-bold text-xs uppercase tracking-[0.2em] mt-6 pt-4 border-t border-gray-50">
                  {benefit.step}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sub-features / Lo que incluye cada pedido */}
        <div className="mt-20 bg-white border border-gray-200 rounded-sm p-8 sm:p-12 shadow-lg max-w-4xl mx-auto">
          <h3 className="text-lg sm:text-xl font-bold uppercase tracking-widest text-brand-dark text-center mb-8 pb-3 border-b border-gray-100">
            Lo que incluye cada pedido de Verde
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              "Plátano verde cosechado a mano y seleccionado minuciosamente.",
              "Precio estándar a $3.50, con opción de hasta $3.00 según volumen.",
              "Embalaje adecuado para conservar la frescura intacta.",
              "Producto garantizado: sin golpes severos ni deterioro.",
              "Atención y asesoría directa personalizada con David Ganchozo.",
              "Garantía total de cambio o reembolso si algo viene mal.",
              "Posibilidad de programar entregas automáticas periódicas."
            ].map((item, idx) => (
              <div key={idx} className="flex items-start space-x-3 text-gray-700">
                <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-xs sm:text-sm font-light leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <button
              onClick={scrollToCalculator}
              className="cursor-pointer bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold py-4 px-8 rounded-sm shadow-md active:scale-95 transition-all text-xs sm:text-sm tracking-widest uppercase"
            >
              Hacer mi pedido con David Ganchozo
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
