import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Story from './components/Story';
import Benefits from './components/Benefits';
import BeforeAfter from './components/BeforeAfter';
import Testimonials from './components/Testimonials';
import Garantia from './components/Garantia';
import AboutCreator from './components/AboutCreator';
import Calculator from './components/Calculator';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

// Resolving custom generated assets via standard Vite URL constructor
const heroImage = new URL('./assets/images/verde_hero_plantain_1783545461302.jpg', import.meta.url).href;
const pataconesImage = new URL('./assets/images/verde_patacones_dish_1783545473323.jpg', import.meta.url).href;
const portraitImage = new URL('./assets/images/jender_llanos_portrait_1783546444815.jpg', import.meta.url).href;

export default function App() {
  return (
    <div className="min-h-screen bg-slate-900 font-sans text-slate-900 antialiased selection:bg-emerald-500 selection:text-slate-950">
      {/* Sticky Premium Header */}
      <Header />

      {/* Hero Section (Above the Fold - Dark Theme) */}
      <Hero heroImageUrl={heroImage} />

      {/* The Problem Section (Light Contrast Block) */}
      <Problem />

      {/* The Founder's Emotional Story (Dark Warm contrast block) */}
      <Story davidPortraitUrl={portraitImage} />

      {/* The Key Benefits & Solution (Light Mint Contrast Block) */}
      <Benefits />

      {/* Before and After Transformation Grid (Dark block) */}
      <BeforeAfter />

      {/* Customer Testimonials & Reviews (Light contrasting Block) */}
      <Testimonials />

      {/* David's Personal Trust Guarantee (Light certificate Block) */}
      <Garantia />

      {/* About the Creator - David Ganchozo (Light detail Block) */}
      <AboutCreator portraitUrl={portraitImage} />

      {/* Interactive Order Calculator & Custom WhatsApp checkout (Dark Slate block) */}
      <Calculator pataconesImageUrl={pataconesImage} />

      {/* Frequently Asked Questions accordion (Dark slate block) */}
      <FAQ />

      {/* Final Action Call to Action and Footer */}
      <Footer />

      {/* Interactive Floating WhatsApp Button */}
      <FloatingWhatsApp />
    </div>
  );
}
