import Navbar from "@/components/Navbar";
import ScrollCanvas from "@/components/ScrollCanvas";
import SpecsSection from "@/components/SpecsSection";

export default function Home() {
  return (
    <main style={{ background: "#050505", minHeight: "100vh" }}>
      <Navbar />
      <ScrollCanvas />
      <SpecsSection />
    </main>
  );
}
