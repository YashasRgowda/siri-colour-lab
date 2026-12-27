import type { Metadata } from "next";
import { readShop } from "@/server/store";
import { PageTitle } from "../../_ui/ui";
import { ShopForm } from "./ShopForm";

export const metadata: Metadata = { title: "Shop details" };

export default async function ShopPage() {
  const { shop, updatedAt, updatedBy } = await readShop();
  const when = updatedAt
    ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date(updatedAt))
    : null;
  return (
    <>
      <PageTitle
        title="Shop details"
        text="These show on every page of the website: the Call and WhatsApp buttons, the footer, the Contact page and Google's listing details."
      />
      {when && (
        <p className="-mt-3 mb-6 text-[0.88rem] text-ink/45">
          Last saved {when}
          {updatedBy ? ` by ${updatedBy}` : ""}
        </p>
      )}
      <ShopForm initial={shop} />
    </>
  );
}
