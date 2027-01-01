import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// Order follows a visitor's questions: who is this, what can they do for me,
// prove it, how do they work, where have they worked, how do I hire them.
const Index = () => (
  <div className="min-h-screen bg-background">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-slate-900"
    >
      Skip to content
    </a>
    <Navigation />
    <main id="main">
      <Hero />
      <div className="hairline mx-auto max-w-6xl" />
      <Services />
      <Work />
      <div className="hairline mx-auto max-w-6xl" />
      <Approach />
      <div className="hairline mx-auto max-w-6xl" />
      <Experience />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
