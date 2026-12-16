import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import About from "@/components/About";
import Work from "@/components/Work";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StorySection from "@/components/StorySection";
import ShowcaseBanner from "@/components/ShowcaseBanner";
import AiOptIn from "@/components/AiOptIn";

export default function Home() {
  return (
    <main className="min-h-screen text-white overflow-x-clip">
      <Header />
      <Hero />
      <ShowcaseBanner />
      <Services />
      <AiOptIn />

      <StorySection>
        <About />
      </StorySection>
      <StorySection>
        <Work />
      </StorySection>
      <StorySection>
        <Pricing />
      </StorySection>
      <StorySection>
        <FAQ />
      </StorySection>
      <StorySection>
        <Contact />
      </StorySection>
      <StorySection>
        <Footer />
      </StorySection>
    </main>
  );
}
