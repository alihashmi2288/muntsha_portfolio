import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { VideoShowcase } from "@/components/VideoShowcase";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <AboutSection />
      <VideoShowcase />
      <ProjectGallery />
      <Footer />
    </main>
  );
}
