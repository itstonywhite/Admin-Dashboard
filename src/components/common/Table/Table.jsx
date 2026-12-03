import Pagination from "../Pagination";
import TableHeader from "./elements/TableHeader";

function Table({
  header = { title: "Item List", Buttons: undefined },
  hasItems,
  pagination,
  children,
}) {
  return (
    <div className="mt-10 border min-w-full! bg-surface primary-border-color rounded-xl">
      <TableHeader header={header} />
      <div className="overflow-hidden rounded-b-xl">
        <div>{children}</div>

        {hasItems && (
          <Pagination
            items={pagination.items}
            setItems={pagination.setItems}
            itemsPerPage={pagination.itemsPerPage}
            resetKey={pagination.resetKey}
          />
        )}
      </div>
    </div>
  );
}

export default Table;
