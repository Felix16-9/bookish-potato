import Navbar from "../Navbar";
import Footer from "../Footer";
import type { ProductPage as Page, ProductSummary } from "@/lib/content";
import Hero from "./Hero";
import Capabilities from "./Capabilities";
import HowItWorks from "./HowItWorks";
import Cards3 from "./Cards3";
import PlatformAccordion from "./PlatformAccordion";
import ProofBand from "./ProofBand";
import Faq from "./Faq";
import PlatformCards from "./PlatformCards";

/* Product page template (SPEC §4): A hero → B capabilities → C how it works →
   cards → D platform → E proof band → F FAQ → G the platform. B–D sit in a
   "curl" panel whose rounded bottom overlaps the proof band.
   NB: no ancestor of a sticky section may set overflow: hidden. */
export default function ProductPage({ product, page }: { product: ProductSummary; page: Page }) {
  return (
    <>
      <Navbar />
      <main>
        <Hero product={product} hero={page.hero} />
        <div className="relative z-10 rounded-b-[32px] bg-magnolia desk:rounded-b-[48px]">
          <Capabilities data={page.capabilities} palette={product.palette} />
          <HowItWorks data={page.how} palette={product.palette} />
          {page.cards && <Cards3 data={page.cards} />}
          <PlatformAccordion data={page.platform} product={product} />
        </div>
        <ProofBand data={page.proof} />
        <Faq items={page.faq} />
        <PlatformCards current={product.slug} />
      </main>
      <Footer />
    </>
  );
}
