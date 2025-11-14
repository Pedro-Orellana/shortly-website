import NavBar from "~/components/main-navbar";
import Hero from "~/components/hero";
import Shorten from "~/components/shorten";
import Stats from "~/components/stats";
import Features from "~/components/features";

export default function Home() {
  return (
    <div>
      <NavBar />
      <Hero />
      <Shorten />
      <Stats />
      <Features />
    </div>
  );
}
