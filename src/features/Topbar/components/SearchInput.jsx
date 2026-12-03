import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import clsx from "clsx";
import { MdKeyboardCommandKey } from "react-icons/md";
import menus from "@/data/menus";

const pages = menus.flatMap((group) => group.items);

const normalize = (text) => text.trim().toLowerCase();

function SearchInput() {
  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const normalizedQuery = normalize(query);
  const results = pages.filter((page) =>
    normalize(page.title).includes(normalizedQuery),
  );

  // Ctrl/Cmd + K
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.code === "KeyK") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // Close the dropdown when clicking outside
  useEffect(() => {
    const onMouseDown = (e) => {
      if (!containerRef.current?.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

  const goTo = (page) => {
    navigate(page.href);
    setQuery("");
    setActiveIndex(0);
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleChange = (e) => {
    setQuery(e.target.value);
    setActiveIndex(0);
    setIsOpen(true);
  };

  const handleKeyDown = (e) => {
    if (e.nativeEvent.isComposing) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setIsOpen(true);
        if (results.length) setActiveIndex((i) => (i + 1) % results.length);
        break;
      case "ArrowUp":
        e.preventDefault();
        setIsOpen(true);
        if (results.length)
          setActiveIndex((i) => (i - 1 + results.length) % results.length);
        break;
      case "Enter": {
        const page = results[activeIndex] ?? results[0];
        if (page) goTo(page);
        break;
      }
      case "Escape":
        setIsOpen(false);
        inputRef.current?.blur();
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative h-10 border rounded-lg primary-border-color w-full min-w-0 sm:w-72 flex items-center justify-center duration-150 focus-within:ring-4 focus-within:ring-cyan-600/10 focus-within:border-cyan-600/10! text-sm"
    >
      <input
        type="text"
        ref={inputRef}
        value={query}
        onChange={handleChange}
        onFocus={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        autoComplete="off"
        role="combobox"
        aria-expanded={isOpen}
        aria-autocomplete="list"
        aria-label="Search"
        className="absolute size-full focus-within:outline-none placeholder:text-sm px-4"
        placeholder="Search pages..."
      />

      <div className="absolute right-4 max-sm:hidden flex-center gap-1 *:size-5 text-sm *:rounded-sm select-none *:bg-chip *:flex-center text-chip-text">
        <span>
          <MdKeyboardCommandKey />
        </span>
        <span>
          <kbd>K</kbd>
        </span>
      </div>

      {isOpen && (
        <div
          role="listbox"
          // keeps the focus on the input when clicking inside the dropdown
          onMouseDown={(e) => e.preventDefault()}
          className="absolute top-full inset-x-0 mt-2 z-50 bg-surface border primary-border-color rounded-lg shadow-lg p-1.5 space-y-1"
        >
          {results.length === 0 ? (
            <p className="px-3 py-2 text-xs text-gray-500 select-none">
              No results found
            </p>
          ) : (
            results.map((page, index) => (
              <button
                key={page.id}
                type="button"
                role="option"
                aria-selected={index === activeIndex}
                onClick={() => goTo(page)}
                onMouseEnter={() => setActiveIndex(index)}
                className={clsx(
                  "w-full h-10 px-3 flex items-center gap-2 rounded-md cursor-pointer select-none text-gray-700 duration-150",
                  index === activeIndex && "bg-gray-100",
                )}
              >
                <page.icon
                  className={clsx(index === activeIndex && "text-teal-600")}
                />
                <span>{page.title}</span>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}

export default SearchInput;
