import clsx from "clsx";
import { useEffect, useState } from "react";

function Pagination({ items, setItems, itemsPerPage, resetKey }) {
  const [currentPage, setCurrentPage] = useState(1);
  const pagesCount = Math.ceil(items.length / itemsPerPage);
  const safePage = Math.min(currentPage, Math.max(pagesCount, 1));

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (resetKey !== undefined) setCurrentPage(1);
  }, [resetKey]);

  useEffect(() => {
    const startIndex = (safePage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setItems(items.slice(startIndex, endIndex));
  }, [safePage, items, itemsPerPage, setItems]);

  const changePageHandler = (pageNumber) => setCurrentPage(pageNumber);

  const renderPageNumbers = () => {
    const pageNumbers = [];

    for (let i = 1; i <= pagesCount; i++) {
      pageNumbers.push(
        <button
          type="button"
          aria-current={i === safePage ? "page" : undefined}
          className={clsx("pagination-button", {
            "active-tab": i === safePage,
            "not-active-tab": i !== safePage,
          })}
          key={i}
          onClick={() => setCurrentPage(i)}
        >
          {i.toLocaleString("en-US")}
        </button>,
      );
    }

    return pageNumbers;
  };

  return (
    <div className="pagination bg-zinc-50/40">
      <button
        type="button"
        disabled={safePage === 1}
        onClick={() => changePageHandler(safePage - 1)}
        className={clsx("pagination-prev-button select-none", {
          "pages-ended active-tab": safePage === 1,
        })}
      >
        Previous
      </button>
      <div className="flex flex-wrap items-center justify-center gap-1 mx-2 max-sm:hidden">
        {renderPageNumbers()}
      </div>
      <span className="mx-2 text-sm text-zinc-600 select-none sm:hidden">
        Page {safePage.toLocaleString("en-US")} of{" "}
        {Math.max(pagesCount, 1).toLocaleString("en-US")}
      </span>
      <button
        type="button"
        disabled={safePage === pagesCount}
        onClick={() => changePageHandler(safePage + 1)}
        className={clsx("pagination-next-button select-none", {
          "pages-ended active-tab": safePage === pagesCount,
        })}
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;
