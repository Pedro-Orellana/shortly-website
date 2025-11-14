import NavBar from "~/components/main-navbar";
import Hero from "~/components/hero";
import Shorten from "~/components/shorten";
import Stats from "~/components/stats";
import Features from "~/components/features";
import CTA from "~/components/cta";
import Footer from "~/components/footer";

export default function Home() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Shorten />
      <Stats />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}
