import { PortfolioWork } from "@/components/portfolio";
import { en } from "@/content/en";
import { portfolioMetadata } from "@/content/metadata";

export const metadata = portfolioMetadata("en", en.work);

export default function EnglishWork() {
  return <PortfolioWork locale="en" copy={en} />;
}
