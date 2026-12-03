import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import {
  HiCheck,
  HiChevronDown,
  HiFilter,
  HiSearch,
  HiX,
} from "react-icons/hi";

function FilterCheckbox({ checked, onChange, children }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
      />
      <span className="flex-center size-4.5 shrink-0 rounded-[5px] border border-zinc-300 bg-surface text-white transition-all peer-checked:border-teal-600 peer-checked:bg-teal-500 peer-focus-visible:ring-2 peer-focus-visible:ring-teal-500/30">
        <HiCheck className="text-sm" />
      </span>
      <span>{children}</span>
    </label>
  );
}

function SortSelect({ id, value, onChange }) {
  const options = [
    { value: "newest", label: "Newest comments" },
    { value: "oldest", label: "Oldest comments" },
  ];

  const selectedIndex = Math.max(
    options.findIndex((option) => option.value === value),
    0,
  );

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(selectedIndex);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleFocusIn = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("focusin", handleFocusIn);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (nextValue) => {
    onChange(nextValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setIsOpen(true);

      setActiveIndex((current) => {
        const base = isOpen ? current : selectedIndex;

        return event.key === "ArrowDown"
          ? (base + 1) % options.length
          : (base - 1 + options.length) % options.length;
      });
    }

    if (event.key === "Home") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      setIsOpen(true);
      setActiveIndex(options.length - 1);
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      if (!isOpen) {
        setActiveIndex(selectedIndex);
        setIsOpen(true);
      } else {
        handleSelect(options[activeIndex].value);
      }
    }
  };

  const selectedOption = options[selectedIndex];

  return (
    <div ref={containerRef} className="relative w-full">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-label="Comment sort order"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        aria-activedescendant={
          isOpen ? `${id}-option-${options[activeIndex].value}` : undefined
        }
        onClick={() => {
          if (!isOpen) setActiveIndex(selectedIndex);
          setIsOpen((previous) => !previous);
        }}
        onKeyDown={handleKeyDown}
        className={clsx(
          "flex h-11 w-full cursor-pointer items-center justify-between gap-3 rounded-xl border bg-surface px-3 text-sm font-medium text-zinc-700 shadow-sm shadow-zinc-900/5 outline-none transition-all duration-200",
          isOpen
            ? "border-teal-500 ring-4 ring-teal-500/10"
            : "border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50",
        )}
      >
        <span>{selectedOption.label}</span>
        <HiChevronDown
          className={clsx(
            "shrink-0 text-base text-zinc-400 transition-transform duration-200",
            isOpen && "rotate-180 text-teal-600",
          )}
        />
      </button>

      <div
        id={`${id}-listbox`}
        role="listbox"
        aria-label="Select comment sort order"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={clsx(
          "absolute right-0 top-full z-60 mt-2 w-full origin-top overflow-hidden rounded-xl border border-zinc-200 bg-surface p-1.5 shadow-xl shadow-zinc-900/10 transition-all duration-200 ease-out",
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none -translate-y-1 scale-[0.98] opacity-0",
        )}
      >
        {options.map((option, index) => {
          const isSelected = value === option.value;
          const isActive = activeIndex === index;

          return (
            <div
              key={option.value}
              id={`${id}-option-${option.value}`}
              role="option"
              aria-selected={isSelected}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => handleSelect(option.value)}
              className={clsx(
                "flex cursor-pointer select-none items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-all duration-150",
                isSelected
                  ? "bg-teal-50 font-medium text-teal-700"
                  : isActive
                    ? "bg-zinc-50 text-zinc-800"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-800",
              )}
            >
              <span>{option.label}</span>
              <span
                className={clsx(
                  "flex size-5 items-center justify-center rounded-md border transition-all duration-150",
                  isSelected
                    ? "border-teal-500 bg-teal-500 text-white"
                    : "border-transparent text-transparent",
                )}
              >
                {isSelected && <HiCheck className="text-sm" />}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CommentsTableToolbar({
  searchQuery,
  onSearchChange,
  isFilterOpen,
  onToggleFilters,
  draftFilters,
  onDraftChange,
  onApply,
  onCancel,
  onReset,
  activeFiltersCount,
}) {
  const updateStatus = (key, checked) => {
    onDraftChange("statuses", {
      ...draftFilters.statuses,
      [key]: checked,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-2 max-sm:grow">
      <div className="xl:relative">
        <button
          type="button"
          onClick={onToggleFilters}
          aria-expanded={isFilterOpen}
          aria-controls="comments-filter-panel"
          className={clsx(
            "flex h-10 cursor-pointer select-none items-center gap-2 rounded-md border px-3 text-sm transition-all",
            isFilterOpen || activeFiltersCount > 0
              ? "border-teal-200 bg-teal-50 text-teal-700"
              : "border-zinc-200 bg-surface text-zinc-600 hover:bg-zinc-50",
          )}
        >
          <HiFilter className="text-base" />
          <span>Filter</span>
          {activeFiltersCount > 0 && (
            <span className="flex-center h-5 min-w-5 rounded-full bg-teal-600 px-1 text-[11px] text-white">
              {activeFiltersCount.toLocaleString("en-US")}
            </span>
          )}
        </button>

        <div
          id="comments-filter-panel"
          aria-hidden={!isFilterOpen}
          inert={!isFilterOpen}
          className={clsx(
            "absolute right-full top-0 z-30 mr-2 w-[min(92vw,360px)] origin-top-right overflow-hidden rounded-xl border bg-surface shadow-xl shadow-zinc-900/10 transition-all duration-300 ease-out max-xl:right-3 max-xl:top-full max-xl:mr-0 max-xl:mt-1 max-sm:inset-x-3 max-sm:w-auto",
            isFilterOpen
              ? "max-h-[min(82dvh,520px)] translate-y-0 scale-100 border-zinc-200 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 scale-[0.98] border-transparent opacity-0",
          )}
        >
          <div className="flex max-h-[min(82dvh,520px)] flex-col">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-zinc-100 bg-surface p-4">
              <div>
                <h3 className="font-bold text-zinc-800">Filter comments</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  You can select multiple filters at once.
                </p>
              </div>
              <button
                type="button"
                onClick={onReset}
                className="cursor-pointer text-xs text-teal-700 hover:text-teal-800"
              >
                Clear filters
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                <section>
                  <label
                    htmlFor="comments-sort-order"
                    className="mb-2 block text-xs font-semibold text-zinc-500"
                  >
                    Sort by
                  </label>
                  <SortSelect
                    id="comments-sort-order"
                    value={draftFilters.sortBy}
                    onChange={(value) => onDraftChange("sortBy", value)}
                  />
                </section>

                <section>
                  <p className="mb-1 text-xs font-semibold text-zinc-500">
                    Publication status
                  </p>
                  <div className="space-y-1">
                    <FilterCheckbox
                      checked={draftFilters.statuses.published}
                      onChange={(checked) => updateStatus("published", checked)}
                    >
                      Published
                    </FilterCheckbox>
                    <FilterCheckbox
                      checked={draftFilters.statuses.pending}
                      onChange={(checked) => updateStatus("pending", checked)}
                    >
                      Pending approval
                    </FilterCheckbox>
                  </div>
                </section>
              </div>
            </div>

            <div className="mx-4 mb-4 mt-2 flex shrink-0 items-center gap-2 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3">
              <button
                type="button"
                onClick={onCancel}
                className="h-10 flex-1 cursor-pointer rounded-md border border-zinc-200 bg-surface px-3 text-sm text-zinc-600 transition hover:bg-zinc-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={onApply}
                className="primary-bg h-10 flex-1 px-3 text-sm"
              >
                Apply filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <label className="relative flex h-10 min-w-47.5 w-[min(52vw,250px)] items-center max-sm:w-auto max-sm:min-w-40 max-sm:flex-1 rounded-md border border-zinc-200 bg-surface px-3 text-zinc-400 transition focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/10">
        <HiSearch className="pointer-events-none absolute left-3 text-lg" />
        <input
          type="text"
          value={searchQuery}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by product name..."
          aria-label="Search comments by product name"
          autoComplete="off"
          className="h-full w-full bg-transparent pl-9 pr-9 text-sm text-zinc-700 outline-none placeholder:text-zinc-400"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500/30"
          >
            <HiX className="text-base" />
          </button>
        )}
      </label>
    </div>
  );
}

export default CommentsTableToolbar;
