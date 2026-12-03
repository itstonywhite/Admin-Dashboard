import { users } from "@/data/users";
import { tickets } from "@/data/tickets";
import { products } from "@/data/products";
import SummaryCard from "./components/SummaryCard";
import { generateSummaries, getDashboardCounts } from "@/utils/home";

function Summaries() {
  const summaries = generateSummaries(
    getDashboardCounts(products, users, tickets),
  );

  return (
    <div className="grid xl:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5 mt-6">
      {summaries.map((summary) => (
        <SummaryCard key={summary.id} {...summary} />
      ))}
    </div>
  );
}

export default Summaries;
