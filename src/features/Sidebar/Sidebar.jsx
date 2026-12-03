import { useEffect } from "react";
import clsx from "clsx";
import SidebarHeader from "./components/SidebarHeader";
import Menu from "./components/Menu";
import ThemeToggle from "./components/ThemeToggle";
import menu from "../../data/menus";

function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    // The drawer is meaningless on desktop, so reset it when the screen grows
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (e) => {
      if (e.matches) onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpointChange);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        className={clsx(
          "fixed inset-0 z-30 bg-black/30 transition-opacity duration-300 lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        id="sidebar"
        className={clsx(
          "fixed inset-y-0 left-0 z-40 flex h-dvh flex-col w-68 max-w-[85vw] overflow-y-auto bg-surface border-r primary-border-color p-6 transition-[translate,visibility] duration-300 ease-out",
          "lg:sticky lg:top-0 lg:z-10 lg:h-screen lg:max-w-none lg:translate-x-0 lg:overflow-visible lg:visible",
          isOpen ? "translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <SidebarHeader onClose={onClose} />
        <Menu menu={menu} onNavigate={onClose} />
        <ThemeToggle />
      </aside>
    </>
  );
}

export default Sidebar;
