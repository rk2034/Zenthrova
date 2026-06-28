import type { Metadata } from "next";
import { 
  Hero, 
  About, 
  Projects, 
  Experience, 
  Services, 
  Contact 
} from "@/components";

export const metadata: Metadata = {
  title: "Zenthrova | Creative Developer & Designer",
  description: "Personal portfolio for Zenthrova — specializing in modern web applications, digital experiences, and creative engineering.",
  openGraph: {
    title: "Zenthrova | Creative Developer",
    description: "Building digital experiences that matter.",
    url: "https://zenthrova.com",
    siteName: "Zenthrova Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Services />
      <Contact />
    </main>
  );
}
