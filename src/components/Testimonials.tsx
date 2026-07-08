import { Star, Quote } from 'lucide-react';
import { Testimonial } from '../types';

export default function Testimonials() {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Carmen Loor",
      role: "Dueña de Restaurante Sabor Amazónico",
      location: "Shushufindi Centro",
      quote: "Tengo un restaurante de comida típica y el plátano verde es fundamental en mi menú. Antes perdía tiempo y dinero buscando buen producto. Desde que compro con David, recibo el verde directamente aquí, fresco, a buen precio y sin dolores de cabeza. El caldo de bola de mi restaurante nunca había quedado tan constante.",
      rating: 5,
    },
    {
      id: 2,
      name: "Rosa Mendoza",
      role: "Ama de Casa",
      location: "Shushufindi",
      quote: "Al principio dudé, porque uno ya está acostumbrado a que nadie garantiza nada. Pero David cumplió su palabra desde el primer pedido. Una vez llegó un racimo con dos plátanos en mal estado y sin ni preguntarme nada me los reemplazó al día siguiente. Eso no se ve seguido. Ya llevo cuatro meses comprando con él.",
      rating: 5,
    },
    {
      id: 3,
      name: "Jorge Cedeño",
      role: "Vendedor en Mercado de Shushufindi",
      location: "Barrio Central",
      quote: "Tengo un puesto de patacones y tigrillo en el mercado. Cuando cambié a Verde noté que mis patacones quedaban más crocantes y el tigrillo con mejor sabor. Mis clientes me lo dijeron ellos mismos. El producto realmente es de mejor calidad y el precio por volumen me ayuda mucho.",
      rating: 5,
    },
    {
      id: 4,
      name: "Margarita Ponce",
      role: "Propietaria de Tienda Don Marcos",
      location: "Shushufindi",
      quote: "Yo compro para mi tienda y para mi casa. El precio es accesible, siempre hay disponibilidad y David es muy puntual. Ya lo recomendé a mis vecinas que tienen tiendas también y todas quedaron contentas. Es un buen producto y una buena persona.",
      rating: 5,
    },
    {
      id: 5,
      name: "Luisa Intriago",
      role: "Cocinera de Comida para Llevar",
      location: "Shushufindi",
      quote: "Preparo comida para llevar desde casa y necesito plátano verde todas las semanas. Con Verde tengo un precio especial por ser cliente frecuente y la entrega a domicilio me ahorra mucho. No volvería a comprar en otro lado.",
      rating: 5,
    }
  ];

  return (
    <section className="bg-brand-light py-20 sm:py-28 text-brand-text relative border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/10 border border-brand-accent/25 rounded-sm">
            Opinión de Nuestros Clientes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-text mt-6 tracking-tight leading-tight">
            "La garantía me convenció, la calidad me enamoró"
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-4 max-w-xl mx-auto font-light leading-relaxed">
            Familias, chefs y comerciantes en todo Shushufindi ya confían en Verde como su socio indispensable de cocina.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t) => (
            <div 
              key={t.id}
              className="bg-white border border-gray-100 rounded-sm p-8 shadow-md hover:shadow-lg transition-all duration-300 relative flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-gray-100/50 -z-0" />
              
              <div className="space-y-4 relative z-10">
                {/* Stars */}
                <div className="flex space-x-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-600 text-xs sm:text-sm italic leading-relaxed underline decoration-brand-accent/20 decoration-2">
                  "{t.quote}"
                </p>
              </div>

              {/* Client Info info */}
              <div className="flex items-center space-x-3.5 pt-6 mt-6 border-t border-gray-100 relative z-10">
                <div className="w-10 h-10 rounded-sm bg-brand-accent/15 text-brand-dark flex items-center justify-center font-extrabold text-sm uppercase tracking-wider">
                  {t.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-brand-text">{t.name}</h4>
                  <p className="text-[10px] text-gray-500 font-semibold">{t.role}</p>
                  <p className="text-[9px] text-gray-400 uppercase tracking-widest font-extrabold mt-1">{t.location}, Ecuador</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
