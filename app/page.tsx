import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Stories from "@/components/Stories";
import About from "@/components/About";
import Careers from "@/components/Careers";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-cyan-500/30">
      <NavBar />
      <Hero />
      <Services />
      <Industries />
      <Stories />
      <About />
      <Careers />
      <Footer />
    </main>
  );
}
