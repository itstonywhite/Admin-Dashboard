import clsx from "clsx";
import { formatCurrency, formatNumber, pluralize } from "@/utils/format";
import { HiSearch } from "react-icons/hi";
import { useMemo, useState } from "react";
import Table from "@/components/common/Table/Table";
import { productsAllTableHeadRow } from "@/data/products";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableHead from "@/components/common/Table/elements/TableHead";
import TableCell from "@/components/common/Table/elements/TableCell";
import EditProductIcon from "../ProductsTable/components/EditProductIcon";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";
import RemoveProductIcon from "../ProductsTable/components/RemoveProductIcon";
import ChangeVisibilityIcon from "../ProductsTable/components/ChangeVisibilityIcon";
import ProductTableToolbar from "./ProductTableToolbar";

const ITEMS_PER_PAGE = 5;

const DEFAULT_FILTERS = {
  sortBy: "newest",
  stockOutOnly: false,
  visibility: {
    public: false,
    private: false,
  },
  minPrice: "",
  maxPrice: "",
};

function ProductTableView({ products, onRemove, onToggleVisibility, onEdit }) {
  const [lastProducts, setLastProducts] = useState(() =>
    [...products].reverse().slice(0, ITEMS_PER_PAGE),
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState(DEFAULT_FILTERS);
  const [draftFilters, setDraftFilters] = useState(DEFAULT_FILTERS);
  const [priceError, setPriceError] = useState("");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
    const hasVisibilityFilter =
      appliedFilters.visibility.public || appliedFilters.visibility.private;

    const result = products.filter((product) => {
      const matchesSearch =
        normalizedQuery.length === 0 ||
        String(product.title ?? "")
          .toLocaleLowerCase()
          .includes(normalizedQuery);

      const matchesStock =
        !appliedFilters.stockOutOnly || Number(product.entity) === 0;

      const matchesVisibility =
        !hasVisibilityFilter ||
        (appliedFilters.visibility.public && product.isPublished) ||
        (appliedFilters.visibility.private && !product.isPublished);

      const price = Number(product.price);
      const matchesMinPrice =
        appliedFilters.minPrice === "" ||
        price >= Number(appliedFilters.minPrice);
      const matchesMaxPrice =
        appliedFilters.maxPrice === "" ||
        price <= Number(appliedFilters.maxPrice);

      return (
        matchesSearch &&
        matchesStock &&
        matchesVisibility &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });

    // Products are kept in insertion order (oldest to newest).
    // Reversing that order gives the newest-first view used by the page today.
    return appliedFilters.sortBy === "oldest" ? result : result.reverse();
  }, [products, searchQuery, appliedFilters]);

  const activeFiltersCount =
    Number(appliedFilters.sortBy !== DEFAULT_FILTERS.sortBy) +
    Number(appliedFilters.stockOutOnly) +
    Number(
      appliedFilters.visibility.public || appliedFilters.visibility.private,
    ) +
    Number(appliedFilters.minPrice !== "" || appliedFilters.maxPrice !== "");

  const updateDraftFilter = (key, value) => {
    setDraftFilters((current) => ({ ...current, [key]: value }));
    setPriceError("");
  };

  const toggleFilterPanel = () => {
    if (isFilterOpen) {
      setIsFilterOpen(false);
      return;
    }

    setDraftFilters({
      ...appliedFilters,
      visibility: { ...appliedFilters.visibility },
    });
    setPriceError("");
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    const minPrice =
      draftFilters.minPrice === "" ? null : Number(draftFilters.minPrice);
    const maxPrice =
      draftFilters.maxPrice === "" ? null : Number(draftFilters.maxPrice);

    if (
      (minPrice !== null && (!Number.isFinite(minPrice) || minPrice < 0)) ||
      (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < 0))
    ) {
      setPriceError("Prices must be numbers greater than or equal to zero.");
      return;
    }

    if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
      setPriceError("Minimum price cannot be greater than maximum price.");
      return;
    }

    setAppliedFilters({
      ...draftFilters,
      visibility: { ...draftFilters.visibility },
    });
    setPriceError("");
    setIsFilterOpen(false);
  };

  const cancelFilters = () => {
    setDraftFilters({
      ...appliedFilters,
      visibility: { ...appliedFilters.visibility },
    });
    setPriceError("");
    setIsFilterOpen(false);
  };

  const resetFilters = () => {
    setDraftFilters({
      ...DEFAULT_FILTERS,
      visibility: { ...DEFAULT_FILTERS.visibility },
    });
    setAppliedFilters({
      ...DEFAULT_FILTERS,
      visibility: { ...DEFAULT_FILTERS.visibility },
    });
    setPriceError("");
    setIsFilterOpen(false);
  };

  const clearSearchAndFilters = () => {
    setSearchQuery("");
    resetFilters();
  };

  const hasAnyProducts = products.length > 0;
  const hasFilteredProducts = filteredProducts.length > 0;
  const paginationResetKey = `${searchQuery}|${JSON.stringify(appliedFilters)}`;

  const tableToolbar = (
    <ProductTableToolbar
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      isFilterOpen={isFilterOpen}
      onToggleFilters={toggleFilterPanel}
      draftFilters={draftFilters}
      onDraftChange={updateDraftFilter}
      onApply={applyFilters}
      onCancel={cancelFilters}
      onReset={resetFilters}
      activeFiltersCount={activeFiltersCount}
      priceError={priceError}
    />
  );

  const emptyMessage = !hasAnyProducts
    ? "No products yet."
    : searchQuery.trim()
      ? `No products found matching "${searchQuery.trim()}".`
      : "No products match the selected filters.";

  return (
    <Table
      header={{
        title: `Product List (${pluralize(filteredProducts.length, "product")})`,
        Buttons: tableToolbar,
      }}
      hasItems={hasFilteredProducts}
      pagination={{
        items: filteredProducts,
        setItems: setLastProducts,
        itemsPerPage: ITEMS_PER_PAGE,
        resetKey: paginationResetKey,
      }}
    >
      <TableHead>
        {productsAllTableHeadRow.map((row, index) => (
          <TableHeadCell key={`${row}-${index}`}>{row}</TableHeadCell>
        ))}
      </TableHead>

      {hasFilteredProducts ? (
        <TableBody>
          {lastProducts.map((product) => (
            <TableRow key={product.id} labels={productsAllTableHeadRow}>
              <TableCell>
                {product.id.length > 10
                  ? `${product.id.slice(0, 10)}...`
                  : product.id}
              </TableCell>
              <TableCell>{product.title}</TableCell>
              <TableCell>
                <img
                  src={product.img}
                  alt={product.title}
                  className="w-19 rounded-md border primary-border-color mt-1 mb-1"
                />
              </TableCell>
              <TableCell>
                <p
                  className={clsx(
                    product.isPublished ? "success-badge" : "danger-badge",
                    "badge",
                  )}
                >
                  {product.isPublished ? "Public" : "Private"}
                </p>
              </TableCell>
              <TableCell>
                {formatCurrency(product.price)}
              </TableCell>
              <TableCell>
                {formatNumber(product.entity)}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <RemoveProductIcon product={product} handler={onRemove} />
                  <ChangeVisibilityIcon
                    product={product}
                    handler={onToggleVisibility}
                  />
                  <EditProductIcon product={product} onSave={onEdit} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      ) : (
        <div className="min-h-56 px-5 py-10 flex flex-col items-center justify-center gap-3 text-center">
          <div className="size-12 flex-center rounded-full bg-zinc-100 text-zinc-400 text-xl">
            <HiSearch aria-hidden="true" />
          </div>
          <p className="text-sm sm:text-base font-semibold text-zinc-700">
            {emptyMessage}
          </p>
          {(searchQuery.trim() || activeFiltersCount > 0) && (
            <button
              type="button"
              onClick={clearSearchAndFilters}
              className="text-sm text-teal-600 hover:text-teal-700 cursor-pointer underline underline-offset-4"
            >
              Clear search and filters
            </button>
          )}
        </div>
      )}
    </Table>
  );
}

export default ProductTableView;
