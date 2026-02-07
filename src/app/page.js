import Hero from "@/app/components/Hero";
import Projects from "@/app/components/Projects";
import Skills from "@/app/components/Skills";
import About from "@/app/components/About";
import Contact from "@/app/components/Contact";


export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      <Hero />
      <Projects />
      <Skills />
      <About />
      <Contact />
    </main>
    
  );
}

