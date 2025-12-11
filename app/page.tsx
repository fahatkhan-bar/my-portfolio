import Header from "./components/Header";
import Hero from "./components/Hero";
import LatestWork from "./components/LatestWork";
import Footer from "./components/Footer";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-black">
        <Hero />
        <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
          <LatestWork />
        </section>
      </main>
      <Footer />
    </>
  );
}
