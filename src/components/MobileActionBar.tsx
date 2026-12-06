import { MapPin, Phone } from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

/** Sticky thumb bar on phones: Call · WhatsApp · Visit. */
export function MobileActionBar() {
  const item = "flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[0.7rem] font-extrabold tracking-widest uppercase";
  return (
    <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex gap-1.5 rounded-full border border-white/10 bg-navy-deep/90 p-1.5 shadow-[0_18px_50px_-18px_rgba(4,18,58,0.75)] backdrop-blur-xl md:hidden">
      <a href={`tel:${site.primaryPhone.tel}`} className={`${item} text-white/85`}>
        <Phone className="h-4 w-4" aria-hidden="true" /> Call
      </a>
      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${item} bg-white text-navy`}>
        <WhatsAppIcon className="h-4 w-4" /> WhatsApp
      </a>
      <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className={`${item} text-white/85`}>
        <MapPin className="h-4 w-4" aria-hidden="true" /> Visit
      </a>
    </div>
  );
}
