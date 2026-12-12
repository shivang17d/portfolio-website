import { LinktreePortfolio } from "@/components/LinktreePortfolio";
import type { PortfolioData } from "@/types/portfolio";
import linksJson from "../../public/data/links.json";

export default function HomePage() {
  const initialData = linksJson as PortfolioData;
  return <LinktreePortfolio initialData={initialData} />;
}
