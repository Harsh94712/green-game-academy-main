import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features"; 
import HowItWorks from "@/components/HowItWorks";
import Gamification from "@/components/Gamification";
import Screenshots from "@/components/Screenshots";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Gamification />
      <Screenshots />
      <Testimonials />
      <Contact />
    </div>
  );
};

export default Index;
