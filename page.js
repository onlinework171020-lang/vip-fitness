import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Trainers from "@/components/Trainers";
import Transformations from "@/components/Transformations";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import ContactMap from "@/components/ContactMap";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Trainers />
      <Transformations />
      <Pricing />
      <Testimonials />
      <ContactMap />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
