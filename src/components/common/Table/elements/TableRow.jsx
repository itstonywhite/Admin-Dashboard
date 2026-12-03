import { Children, cloneElement, isValidElement } from "react";

// labels: the table head titles, shown next to each value in the card layout
const TableRow = ({ children, labels }) => {
  return (
    <div
      className="flex *:h-14 *:flex *:items-center text-sm items-center *:px-3 flex-1 shrink!
      *:flex-1 *:shrink even:bg-zinc-100
      max-xl:flex-col max-xl:items-stretch max-xl:rounded-xl max-xl:border max-xl:border-zinc-200
      max-xl:bg-surface max-xl:even:bg-surface max-xl:py-1 max-xl:*:h-auto max-xl:*:min-h-10 max-xl:*:flex-none"
    >
      {Children.map(children, (child, index) =>
        isValidElement(child)
          ? cloneElement(child, { label: labels?.[index] })
          : child,
      )}
    </div>
  );
};

export default TableRow;
