import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Truck, 
  MessageSquare, 
  ArrowRight, 
  Flame, 
  Sparkles, 
  Gift
} from 'lucide-react';

interface CalculatorProps {
  pataconesImageUrl: string;
}

export default function Calculator({ pataconesImageUrl }: CalculatorProps) {
  // Order state variables
  const [quantity, setQuantity] = useState<number>(5);
  const [name, setName] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [profile, setProfile] = useState<string>('Restaurante / Negocio');
  const [deliveryDay, setDeliveryDay] = useState<string>('Mañana mismo');
  const [notes, setNotes] = useState<string>('');
  const [orderSent, setOrderSent] = useState<boolean>(false);

  // Calculations
  // Standard price is $3.50, bulk is $3.00 if quantity >= 10
  const isBulk = quantity >= 10;
  const unitPrice = isBulk ? 3.00 : 3.50;
  const subtotal = quantity * unitPrice;
  // Shipping is free if quantity >= 5, otherwise $1.50
  const isFreeShipping = quantity >= 5;
  const shippingFee = isFreeShipping ? 0 : 1.50;
  const total = subtotal + shippingFee;

  // Real WhatsApp connection to David Ganchozo
  const handleWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !address) {
      alert('Por favor, ingresa tu nombre y dirección para agilizar tu entrega.');
      return;
    }

    const formattedMessage = `¡Hola David Ganchozo! 🟢 Me interesa hacer un pedido de VERDE Fresco.

Aquí están mis detalles de entrega para coordinar:
• *Nombre:* ${name}
• *Perfil:* ${profile}
• *Cantidad:* ${quantity} presentación(es) estándar
• *Precio Unitario:* $${unitPrice.toFixed(2)} ${isBulk ? '(¡Precio Especial por Volumen!)' : ''}
• *Subtotal:* $${subtotal.toFixed(2)}
• *Envío a Domicilio:* ${address}
• *Costo de Envío:* ${isFreeShipping ? '¡GRATIS!' : `$${shippingFee.toFixed(2)}`}
• *Preferencia de Entrega:* ${deliveryDay}
• *Total Estimado:* $${total.toFixed(2)}
${notes ? `• *Notas adicionales:* ${notes}` : ''}

Quedo a la espera de tu confirmación de disponibilidad. ¡Muchas gracias!`;

    const encodedText = encodeURIComponent(formattedMessage);
    const whatsappUrl = `https://wa.me/593985768314?text=${encodedText}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    setOrderSent(true);
  };

  const handleQuickQuantity = (qty: number) => {
    setQuantity(qty);
  };

  return (
    <section id="order-section" className="bg-brand-dark text-white py-20 sm:py-28 relative overflow-hidden border-b-4 border-brand-accent">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-accent/5 blur-3xl rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/15 border border-brand-accent/30 rounded-sm">
            Únete a la Revolución de la Frescura
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-6 tracking-tight leading-tight">
            Haz Tu Pedido Sin Riesgo Hoy
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-xl mx-auto font-light leading-relaxed">
            Calcula tu precio especial en tiempo real, completa tus datos de entrega y envíaselo directamente a David Ganchozo por WhatsApp.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          
          {/* Left Column: Interactive Calculator & Visuals */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Interactive Calculator */}
            <div className="bg-[#033c2e]/60 border border-brand-accent/25 rounded-sm p-6 sm:p-8 shadow-2xl relative">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="w-5 h-5 text-brand-accent" />
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider">Calculadora Inteligente</h3>
                </div>
                {isBulk ? (
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1.5 bg-brand-accent text-brand-dark rounded-sm">
                    ¡Precio Mayorista!
                  </span>
                ) : (
                  <span className="text-xs text-slate-300 font-light">
                    Sugerido: 10 o más para mayorista
                  </span>
                )}
              </div>

              {/* Quantity Slider / Buttons */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm font-bold text-slate-200">Cantidad de Presentaciones:</span>
                  <span className="text-2xl font-extrabold text-brand-accent">{quantity} packs</span>
                </div>

                {/* Slider */}
                <input 
                  type="range" 
                  min="1" 
                  max="50" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                  className="w-full accent-brand-accent cursor-pointer h-1.5 bg-[#044c3b] rounded-sm"
                />

                {/* Preset Options */}
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {[2, 5, 10, 25].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleQuickQuantity(preset)}
                      className={`cursor-pointer text-xs font-bold py-2 px-1.5 rounded-sm border transition-all text-center uppercase tracking-wider ${
                        quantity === preset
                          ? 'bg-brand-accent border-brand-accent text-brand-dark shadow-md'
                          : 'bg-brand-dark/40 border-white/10 text-slate-300 hover:bg-brand-dark/80'
                      }`}
                    >
                      {preset === 10 ? '10 (Súper)' : preset === 25 ? '25 (Mayorista)' : `${preset} packs`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Breakdown Container */}
              <div className="mt-8 space-y-3.5 bg-black/20 p-5 rounded-sm border border-brand-accent/20">
                <div className="flex justify-between text-xs sm:text-sm text-slate-300 font-light">
                  <span>Precio de Presentación:</span>
                  <span className="font-semibold text-slate-200">
                    ${unitPrice.toFixed(2)} c/u {isBulk && <span className="text-brand-accent text-xs">(Descuento)</span>}
                  </span>
                </div>
                
                <div className="flex justify-between text-xs sm:text-sm text-slate-300 font-light">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-200">${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-xs sm:text-sm text-slate-300 font-light items-center">
                  <span className="flex items-center space-x-1">
                    <Truck className="w-4 h-4 text-brand-accent" />
                    <span>Envío a Domicilio:</span>
                  </span>
                  <span className={`font-semibold ${isFreeShipping ? 'text-brand-accent text-xs sm:text-sm font-bold' : 'text-slate-200'}`}>
                    {isFreeShipping ? '¡GRATIS! (Ahorras $1.50)' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>

                <div className="pt-3 border-t border-[#044c3b] flex justify-between items-end">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-slate-300 font-bold">Total Estimado:</p>
                    <p className="text-[10px] text-brand-accent font-medium uppercase tracking-wider">Garantía total de satisfacción</p>
                  </div>
                  <span className="text-3xl font-extrabold text-white">${total.toFixed(2)}</span>
                </div>
              </div>

              {/* Trust disclaimer */}
              <p className="text-[10.5px] text-slate-300 mt-4 leading-relaxed text-center italic font-light">
                * No tienes que pagar nada con tarjeta de crédito por la web. Revisas tu plátano verde fresco al recibirlo, te convences de la calidad y lo pagas directamente a David.
              </p>
            </div>

            {/* Food Appetizing Card with generated patacones */}
            <div className="relative border border-brand-accent/20 rounded-sm overflow-hidden shadow-2xl h-52 sm:h-64">
              <img 
                src={pataconesImageUrl} 
                alt="Deliciosos patacones crujientes hechos con Verde" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent p-6 flex flex-col justify-end">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-accent flex items-center space-x-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sabor Inigualable</span>
                </span>
                <p className="text-sm font-bold text-white max-w-sm leading-relaxed">
                  Patacones crocantes, tigrillos sabrosos y caldos de bola contundentes. Todo empieza con Verde.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Form (Checkout) */}
          <div className="lg:col-span-6">
            <form 
              onSubmit={handleWhatsAppOrder}
              className="bg-[#033c2e]/60 border border-brand-accent/25 rounded-sm p-6 sm:p-8 shadow-2xl space-y-5"
            >
              <div className="border-b border-brand-accent/20 pb-4 mb-2">
                <div className="flex items-center space-x-2 text-brand-accent">
                  <Flame className="w-5 h-5" />
                  <h3 className="text-lg font-bold text-white uppercase tracking-wider">Pedido Directo</h3>
                </div>
                <p className="text-xs text-slate-300 mt-1 font-light">
                  Completa los datos. El sistema generará tu pedido de inmediato.
                </p>
              </div>

              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200 uppercase tracking-widest">
                  Nombre Completo / Negocio: *
                </label>
                <input 
                  type="text"
                  required
                  placeholder="Ej: Carmen Loor o Restaurante Sabor Manabita"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-brand-dark/40 border border-brand-accent/25 focus:border-brand-accent rounded-sm px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              {/* Delivery Profile */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200 uppercase tracking-widest">
                  ¿Para qué usarás el plátano verde?
                </label>
                <select
                  value={profile}
                  onChange={(e) => setProfile(e.target.value)}
                  className="w-full bg-brand-dark/40 border border-brand-accent/25 focus:border-brand-accent rounded-sm px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                >
                  <option value="Restaurante / Negocio de Comida">Restaurante / Negocio de Comida</option>
                  <option value="Ama de Casa / Consumo Familiar">Ama de Casa / Consumo Familiar</option>
                  <option value="Tienda de Barrio / Puesto de Mercado">Tienda de Barrio / Puesto de Mercado</option>
                  <option value="Otro Destino Especial">Otro Destino Especial</option>
                </select>
              </div>

              {/* Delivery Address */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200 uppercase tracking-widest">
                  Dirección Completa de Entrega: *
                </label>
                <input 
                  type="text"
                  required
                  placeholder="Ej: Av. Metropolitana y Calle 10, Portoviejo"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-brand-dark/40 border border-brand-accent/25 focus:border-brand-accent rounded-sm px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                />
              </div>

              {/* Preference of Delivery Day */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200 uppercase tracking-widest">
                  ¿Cuándo deseas recibirlo?
                </label>
                <select
                  value={deliveryDay}
                  onChange={(e) => setDeliveryDay(e.target.value)}
                  className="w-full bg-brand-dark/40 border border-brand-accent/25 focus:border-brand-accent rounded-sm px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                >
                  <option value="Mañana mismo por la mañana">Mañana mismo (Sugerido)</option>
                  <option value="En menos de 24 horas laborables">En menos de 24 horas</option>
                  <option value="Coordinar un día específico con David">Coordinar día específico con David</option>
                  <option value="Pedido programado semanalmente">Programado semanalmente (Negocios)</option>
                </select>
              </div>

              {/* Additional notes */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-200 uppercase tracking-widest">
                  Notas Adicionales (Opcional):
                </label>
                <textarea 
                  placeholder="Ej: Tocar el timbre de reja negra, por favor plátanos muy duros para chifles..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={2}
                  className="w-full bg-brand-dark/40 border border-brand-accent/25 focus:border-brand-accent rounded-sm px-4 py-3 text-sm text-white focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* CTA Action button */}
              <button
                type="submit"
                className="cursor-pointer w-full bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-extrabold text-sm sm:text-base py-4 rounded-sm shadow-xl active:scale-95 transition-all duration-200 flex items-center justify-center space-x-2 uppercase tracking-widest"
                id="submit-order-whatsapp-btn"
              >
                <span>QUIERO MI VERDE FRESCO — CONTACTAR A DAVID</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              {/* Direct Alternative Indicator */}
              <div className="flex items-center justify-center space-x-2 text-xs text-slate-300 pt-1 font-light">
                <MessageSquare className="w-4 h-4 text-brand-accent" />
                <span>Se abrirá WhatsApp Web/Móvil con tu pedido formateado</span>
              </div>

              {orderSent && (
                <div className="p-3 bg-brand-dark border border-brand-accent/30 rounded-sm text-center text-xs text-brand-accent font-semibold uppercase tracking-wider">
                  ✓ ¡Pedido pre-formateado con éxito! Si no se abrió WhatsApp automáticamente, David Ganchozo responderá con rapidez apenas le envíes el texto generado.
                </div>
              )}
            </form>
          </div>

        </div>

        {/* BONOS INCLUIDOS BLOCK */}
        <div className="mt-20 sm:mt-28 border border-brand-accent/20 bg-black/25 p-8 sm:p-12 rounded-sm max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-brand-accent uppercase tracking-[0.25em] px-4 py-2 bg-brand-accent/15 border border-brand-accent/30 rounded-sm">
              <Gift className="w-4 h-4 inline mr-2" />
              Bonos de Valor Exclusivos
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-6">
              Beneficios Adicionales Incluidos con tu Compra
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-3 font-light leading-relaxed">
              Al confiar en Verde como tu proveedor regular, David te otorga estos beneficios sin costo alguno:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-[#033c2e] border border-brand-accent/15 p-6 rounded-sm relative overflow-hidden">
              <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-brand-accent/15 text-brand-accent rounded-sm border border-brand-accent/20">
                Bono 1
              </span>
              <h4 className="font-bold text-sm sm:text-base text-white uppercase tracking-wider">Descuentos por compras al por mayor</h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-light">
                Mientras más compras, más ahorras. Los precios por volumen están diseñados especialmente para restaurantes, puestos de comida y tiendas de barrio. Rango tarifario desde $3.00.
              </p>
            </div>

            <div className="bg-[#033c2e] border border-brand-accent/15 p-6 rounded-sm relative overflow-hidden">
              <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-brand-accent/15 text-brand-accent rounded-sm border border-brand-accent/20">
                Bono 2
              </span>
              <h4 className="font-bold text-sm sm:text-base text-white uppercase tracking-wider">Promoción "Lleve más, pague menos"</h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-light">
                En temporadas especiales y según disponibilidad, activamos promociones donde te llevas unidades adicionales de regalo al mismo precio. ¡Gana tu negocio y tu bolsillo!
              </p>
            </div>

            <div className="bg-[#033c2e] border border-brand-accent/15 p-6 rounded-sm relative overflow-hidden">
              <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-brand-accent/15 text-brand-accent rounded-sm border border-brand-accent/20">
                Bono 3
              </span>
              <h4 className="font-bold text-sm sm:text-base text-white uppercase tracking-wider">Entrega a domicilio gratuita</h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-light">
                En pedidos superiores al mínimo de 5 bultos, Verde te lleva la fruta hasta tu puerta sin cobrarte un solo dólar por flete. Ahorra tiempo valioso y gastos de transporte.
              </p>
            </div>

            <div className="bg-[#033c2e] border border-brand-accent/15 p-6 rounded-sm relative overflow-hidden">
              <span className="absolute top-3 right-3 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-brand-accent/15 text-brand-accent rounded-sm border border-brand-accent/20">
                Bono 4
              </span>
              <h4 className="font-bold text-sm sm:text-base text-white uppercase tracking-wider">Programa de cliente frecuente</h4>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-light">
                Nuestros clientes fijos acceden a canales prioritarios en épocas de escasez y sequía, asegurando su suministro antes que nadie y garantizando que sus cocinas nunca se detengan.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
