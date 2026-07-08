import { MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show the helpful tooltip after 3 seconds to catch the user's eye gently
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    // Auto hide the tooltip after 8 seconds so it doesn't clutter the screen
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center space-x-3 pointer-events-none">
      {/* Tooltip / Speech bubble */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="pointer-events-auto bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-2xl border border-emerald-500/30 flex items-center space-x-2 relative"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="tracking-wide">¿Dudas? ¡Escríbeme directo!</span>
            
            {/* Close button for tooltip */}
            <button 
              onClick={() => setShowTooltip(false)}
              className="ml-1 text-slate-400 hover:text-white transition-colors p-0.5 text-[10px] font-bold"
            >
              ✕
            </button>
            
            {/* Arrow */}
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-slate-900 border-r border-t border-emerald-500/30 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.a
        id="floating-whatsapp-btn"
        href="https://wa.me/593985768314?text=Hola%20David!%20Me%20interesa%20hacer%20un%20pedido%20de%20Verde%20Fresco%20de%20Shushufindi."
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto relative flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
        onMouseEnter={() => setShowTooltip(true)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      >
        {/* Ring animations for active invitation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none" />
        
        {/* Modern WhatsApp icon representation inside our branding guidelines */}
        <svg 
          viewBox="0 0 24 24" 
          className="w-7 h-7 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.031 2c-5.514 0-9.989 4.478-9.989 10.013 0 1.908.532 3.69 1.45 5.215L2.007 22l4.914-1.285c1.472.802 3.147 1.258 4.922 1.258 5.514 0 9.989-4.478 9.989-10.012C21.832 6.478 17.357 2 12.031 2zm6.39 13.761c-.255.726-1.5 1.328-2.072 1.402-.514.067-1.189.102-1.91-.129-2.883-.925-4.832-3.864-4.974-4.053-.142-.19-1.155-1.54-1.155-2.937 0-1.397.722-2.084.977-2.355.255-.271.566-.339.75-.339.184 0 .368.002.531.01.17.009.397-.066.623.479.227.553.779 1.901.848 2.04.067.138.112.3-.023.565-.135.266-.202.38-.4.613-.198.234-.413.488-.178.89.234.402.735 1.215 1.439 1.842.906.808 1.668 1.058 2.107 1.239.439.181.693.15.948-.147.255-.297 1.09-1.272 1.384-1.708.294-.436.589-.364.985-.217.396.147 2.518 1.19 2.943 1.402.425.213.708.319.81.498.102.179.102.908-.153 1.634z" />
        </svg>
      </motion.a>
    </div>
  );
}
