import { SiteChrome } from "@/components/SiteChrome";

/**
 * Saving in the admin panel refreshes pages straight away. This hourly refresh is only a safety net:
 * if the database was ever unreachable during a refresh, the page corrects itself within the hour.
 */
export const revalidate = 3600;

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
