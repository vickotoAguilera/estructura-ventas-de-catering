import type { Metadata } from "next";
import Script from "next/script";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import VideoGallery from "../components/VideoGallery";
import VipHorizontalGallery from "../components/VipHorizontalGallery";
import StationsShowroom from "../components/StationsShowroom";
import InteractiveMenu from "../components/InteractiveMenu";
import MenuShowcase from "../components/MenuShowcase";
import EcoBanner from "../components/EcoBanner";
import CorporateTeaser from "../components/CorporateTeaser";
import AboutSkeleton from "../components/AboutSkeleton";
import TrustSection from "../components/TrustSection";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import InstagramGrid from "../components/InstagramGrid";
import ConciergeForm from "../components/ConciergeForm";
import LeadMagnet from "../components/LeadMagnet";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";

export const metadata: Metadata = {
  title: "Catering de Lujo en Santiago",
  description:
    "Experiencias gastronomicas premium con cocteleria de autor, estaciones en vivo y servicio boutique.",
  openGraph: {
    title: "Catering de Lujo en Santiago",
    description:
      "Estaciones gourmet, cocteleria premium y eventos VIP con sello editorial.",
    url: "/",
    images: [
      {
        url: "/og/cover",
        width: 1200,
        height: 630,
        alt: "Catering Coctel - Lujo silencioso",
      },
    ],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CateringService",
  name: "Catering Coctel",
  description:
    "Servicio de catering premium en Santiago con cocteleria de autor y estaciones en vivo.",
  areaServed: "Santiago, CL",
  url: "https://cateringcoctel.cl",
  image: "https://cateringcoctel.cl/og/cover",
  telephone: "+56 9 6269 8366",
  priceRange: "$$$",
};

const Page = () => {
  return (
    <main className="bg-stone-50">
      <Script
        id="cateringcoctel-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <ScrollReveal>
        <Hero />
      </ScrollReveal>
      <ScrollReveal>
        <VideoGallery />
      </ScrollReveal>
      <ScrollReveal>
        <VipHorizontalGallery />
      </ScrollReveal>
      <ScrollReveal>
        <StationsShowroom />
      </ScrollReveal>
      <ScrollReveal>
        <InteractiveMenu />
      </ScrollReveal>
      <ScrollReveal>
        <MenuShowcase />
      </ScrollReveal>
      <ScrollReveal>
        <EcoBanner />
      </ScrollReveal>
      <ScrollReveal>
        <CorporateTeaser />
      </ScrollReveal>
      <ScrollReveal>
        <AboutSkeleton />
      </ScrollReveal>
      <ScrollReveal>
        <TrustSection />
      </ScrollReveal>
      <ScrollReveal>
        <Testimonials />
      </ScrollReveal>
      <ScrollReveal>
        <FAQ />
      </ScrollReveal>
      <ScrollReveal>
        <InstagramGrid />
      </ScrollReveal>
      <ScrollReveal>
        <ConciergeForm />
      </ScrollReveal>
      <ScrollReveal>
        <LeadMagnet />
      </ScrollReveal>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </main>
  );
};

export default Page;
