import { isValidElement } from "react";
import Filter from "./Filter";
import Search from "./Search";

function TableHeader({ header }) {
  const { Buttons } = header;

  return (
    <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 min-h-16">
      <p className="text-lg sm:text-xl">
        <strong>{header.title}</strong>
      </p>
      {Buttons ? (
        <div className="flex grow flex-wrap items-center justify-end gap-2 sm:grow-0">
          {isValidElement(Buttons) ? Buttons : <Buttons />}
        </div>
      ) : (
        <div className="flex text-gray-500 *:h-10 *:bg-linear-to-t *:from-zinc-50 *:cursor-pointer *:select-none *:hover:to-zinc-50 *:hover:from-transparent *:hover:shadow-sm *:focus-within:ring-4 *:duration-150 *:focus-within:ring-gray-500/20 *:border *:primary-border-color *:rounded-md *:px-3 items-center gap-3">
          <Filter />
          <Search />
        </div>
      )}
    </div>
  );
}

export default TableHeader;
