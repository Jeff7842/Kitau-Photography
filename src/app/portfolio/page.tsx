import { PortfolioView } from "@/components/sections/PortfolioView";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "Portfolio",
  "Weddings, events, studio portraits and outdoor shoots photographed by the Kitau team.",
  "/portfolio",
);

export default function PortfolioPage() {
  return <PortfolioView />;
}
