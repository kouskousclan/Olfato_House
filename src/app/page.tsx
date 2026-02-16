import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/ui/Hero";
import { Footer } from "@/components/layout/Footer";
import { Catalog } from "@/components/features/Catalog";
import { supabase } from "@/lib/supabase";
import { Perfume } from "@/data/perfumes";

export const revalidate = 0; // Ensure dynamic data fetching

export default async function Home() {
  const { data, error } = await supabase
    .from('perfumes')
    .select('*');

  if (error) {
    console.error("Error fetching perfumes:", error);
  }

  const perfumes = (data || []) as Perfume[];

  return (
    <main className="min-h-screen bg-luxury-white flex flex-col">
      <Navbar />
      <Hero />
      <Catalog initialPerfumes={perfumes} />
      <Footer />
    </main>
  );
}
