import type { ReactNode } from "react";
import { ChatOrb } from "./ChatOrb";
import { ClickBurst } from "./ClickBurst";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { JsonLd } from "./JsonLd";
import { MobileActionBar } from "./MobileActionBar";
import { businessSchema, websiteSchema } from "@/lib/schema";
import { getShop } from "@/server/shop";

/** Header, footer, floating buttons and business schema around every public page. */
export async function SiteChrome({ children }: { children: ReactNode }) {
  const shop = await getShop();
  return (
    <div className="site-cursor">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <JsonLd data={[businessSchema(shop), websiteSchema()]} />
      <Header phone={shop.primaryPhone} whatsapp={shop.whatsapp} />
      <main id="main">{children}</main>
      <Footer />
      <ClickBurst />
      <ChatOrb whatsapp={shop.whatsapp} />
      <MobileActionBar />
    </div>
  );
}
