import { Catalogo } from "@/components/site/catalogo";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { MaisProcurados } from "@/components/site/mais-procurados";
import { Sobre } from "@/components/site/sobre";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MaisProcurados />
        <Catalogo />
        <Sobre />
      </main>
      <Footer />
    </>
  );
}
