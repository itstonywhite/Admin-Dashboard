import clsx from "clsx";

function TableCell({ children, className, label }) {
  return (
    <div
      data-label={label || undefined}
      className={clsx(
        className,
        "line-clamp-1",
        // card layout (below xl): "label ..... value" rows
        "max-xl:flex max-xl:items-center max-xl:gap-3 max-xl:overflow-visible max-xl:border-b max-xl:border-zinc-100 max-xl:py-1.5 max-xl:last:border-b-0 max-xl:*:min-w-0 max-xl:*:wrap-anywhere",
        label
          ? "max-xl:justify-between max-xl:before:shrink-0 max-xl:before:text-xs max-xl:before:font-semibold max-xl:before:text-zinc-500 max-xl:before:content-[attr(data-label)]"
          : "max-xl:justify-end",
      )}
    >
      {children}
    </div>
  );
}

export default TableCell;
