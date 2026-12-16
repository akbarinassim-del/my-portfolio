import { PortfolioWork } from "@/components/portfolio";
import { fa } from "@/content/fa";
import { portfolioMetadata } from "@/content/metadata";

export const metadata = portfolioMetadata("fa", fa.work);

export default function PersianWork() {
  return <PortfolioWork locale="fa" copy={fa} />;
}
