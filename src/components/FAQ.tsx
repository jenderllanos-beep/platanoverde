import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { FAQItem } from '../types';

export default function FAQ() {
  const [openId, setOpenId] = useState<number | null>(1); // default open first

  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "¿En qué zonas hay disponibilidad de entrega?",
      answer: "David atiende personalmente su área de cobertura principal en Shushufindi. La mejor forma de confirmar si tu zona específica cuenta con cobertura y disponibilidad hoy mismo es contactándote directamente por WhatsApp para realizar una verificación rápida. La red logística de Verde se encuentra expandiéndose continuamente para llegar a más hogares y cocinas comerciales."
    },
    {
      id: 2,
      question: "¿Qué pasa si el plátano llega en mal estado?",
      answer: "La garantía de Verde es clara y transparente: si el producto no arriba en las condiciones perfectas prometidas, cuentas con el derecho inmediato a un reemplazo urgente de la fruta o a la devolución total de tu dinero. Solo contáctate directamente con David por el chat, explícale la situación y te dará una solución satisfactoria sin pedir explicaciones largas."
    },
    {
      id: 3,
      question: "¿Puedo hacer pedidos recurrentes para mi negocio?",
      answer: "Sí, por supuesto. De hecho, Verde ha sido especialmente diseñado con este enfoque. Los restaurantes, comedores o puestos tradicionales que requieren un suministro regular y sin sobresaltos pueden acordar una programación de entregas recurrentes. De esta manera, aseguras un precio por volumen congelado, un stock prioritario y un cronograma de entregas fijado según tus horarios de cocina."
    },
    {
      id: 4,
      question: "¿Cuánto tiempo de anticipación necesito para hacer un pedido?",
      answer: "Depende de la magnitud del pedido y tu ubicación. Para bultos y pedidos de tamaño regular, coordinar con un día de anticipación es suficiente para asegurar la entrega fresca. Para pedidos de alta escala (negocios mayoristas) o zonas retiradas, sugerimos coordinar con un par de días de holgura. David te orientará de inmediato durante tu consulta inicial."
    },
    {
      id: 5,
      question: "¿El precio de $3.50 es por unidad o por presentación?",
      answer: "El valor de $3.50 es por la presentación estándar de Verde. Para darte todos los pormenores exactos sobre el peso, la cantidad de clusters y las dimensiones disponibles en cada entrega, David te facilitará toda la información de inmediato en tu chat sin ningún tipo de compromiso."
    },
    {
      id: 6,
      question: "¿Los descuentos por volumen aplican desde el primer pedido?",
      answer: "Sí, sin esperas de antigüedad. Si tu primera orden ya alcanza la cantidad de volumen requerida (por ejemplo, 10 o más presentaciones), la reducción a precio mayorista se aplicará automáticamente sobre el costo final de tu primer envío. Valoramos tu iniciativa comercial desde el primer instante."
    },
    {
      id: 7,
      question: "¿Cómo sé que el producto es realmente fresco y de buena calidad?",
      answer: "Nuestra garantía incondicional de cambio o devolución es la prueba definitiva de nuestro estándar. Ningún comerciante que venda un producto deficiente o viejo podría permitirse una política tan rigurosa sin quebrar. David sostiene esta promesa en cada entrega porque confía plenamente en la meticulosidad de su selección manual de la cosecha."
    }
  ];

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="bg-brand-dark text-white py-20 sm:py-28 relative overflow-hidden border-b border-brand-accent/25">
      {/* Decorative glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-brand-accent/5 blur-3xl rounded-full"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/15 border border-brand-accent/30 rounded-sm">
            Preguntas Frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold mt-6 tracking-tight text-white leading-tight">
            Resolvemos Todas tus Dudas
          </h2>
          <p className="text-slate-300 text-sm mt-4 max-w-xl mx-auto font-light leading-relaxed">
            La transparencia es clave para una relación de confianza. Si tienes alguna otra duda, David te atenderá con gusto.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div 
                key={faq.id}
                className="bg-[#033c2e]/60 border border-brand-accent/20 rounded-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(faq.id)}
                  className="cursor-pointer w-full text-left p-5 flex justify-between items-center space-x-4 focus:outline-none"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-100 hover:text-brand-accent transition-colors">
                    {faq.question}
                  </span>
                  <span className="text-brand-accent shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-[#044a3b] text-slate-300 text-xs sm:text-sm leading-relaxed font-light animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
