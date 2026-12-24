
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import LatestProducts from "@/components/LatestProducts";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      {/* <NavBar /> */}
      <Hero />
      <LatestProducts />
      <About />
    </main>
  );
}
