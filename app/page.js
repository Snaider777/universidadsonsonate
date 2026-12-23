import Hero from "@/Components/Locale/index/Hero";
import BienvenidaUSO from "@/Components/Locale/index/BienvenidaUSO";
import SlideOfertaAcademica from "@/Components/Locale/index/SlideOfertaAcademica";
import VidaUSO from "@/Components/Locale/index/VidaUSO";
import ComoEntrar from "@/Components/Locale/index/ComoEntrar";
import ConveniosUSO from "@/Components/Locale/index/ConveniosUSO";

export default function Home() {
  return (
    <>
      <Hero />
      <SlideOfertaAcademica />
      <VidaUSO />
      <ComoEntrar />
      <BienvenidaUSO />
      <ConveniosUSO />
    </>
  );
}
