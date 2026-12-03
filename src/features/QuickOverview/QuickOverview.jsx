import LastProducts from "./components/LastProducts";
import LastUsers from "./components/LastUsers";

function QuickOverview() {
  return (
    <div
      className="grid grid-cols-1 xl:grid-cols-5 *:p-4 sm:*:p-5 *:border *:primary-border-color
    *:bg-surface *:rounded-xl gap-5 *:shadow"
    >
      <LastProducts />
      <LastUsers />
    </div>
  );
}

export default QuickOverview;
