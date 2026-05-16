import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCakes from './components/FeaturedCakes';
import CustomCakeSection from './components/CustomCakeSection';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import InstagramSection from './components/InstagramSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFAB from './components/WhatsAppFAB';
import BottomNav from './components/BottomNav';

export default function App() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedCakes />
      <CustomCakeSection />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <InstagramSection />
      <FAQ />
      <Contact />
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppFAB />
      <BottomNav />
    </main>
  );
}
