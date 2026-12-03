import { Link } from "react-router";
import Summaries from "@/features/Summaries/Summaries";
import TitleSection from "@/components/common/TitleSection";
import DetailsChart from "@/features/DetailsChart/DetailsChart";
import ProductsTable from "@/features/ProductsTable/ProductsTable";
import QuickOverview from "@/features/QuickOverview/QuickOverview";
import useTitle from "@/hooks/useTitle";

function Home() {
  useTitle("Admin Panel - Dashboard");

  return (
    <>
      <TitleSection
        title="Dashboard"
        buttons={
          <Link
            to="/products"
            className="select-none primary-bg px-3 py-1.5 rounded-md cursor-pointer hover:opacity-90 text-white"
          >
            Create Product
          </Link>
        }
      />
      <Summaries />
      <div className="mt-10 pb-10 space-y-10 md:mt-20">
        <DetailsChart />
        <ProductsTable />
        <QuickOverview />
      </div>
    </>
  );
}

export default Home;
