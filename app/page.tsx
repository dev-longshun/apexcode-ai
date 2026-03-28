import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ApiIntegration from "@/components/ApiIntegration";
import Pricing from "@/components/Pricing";
import Trust from "@/components/Trust";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <ApiIntegration />
        <Pricing />
        <Trust />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
