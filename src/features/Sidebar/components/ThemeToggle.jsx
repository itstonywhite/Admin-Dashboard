import { useLayoutEffect } from "react";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi2";
import useLocalStorage from "../../../hooks/useLocalStorage";

function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage("theme", "light");
  const isDark = theme === "dark";

  // Layout effect: apply the class before paint to avoid a light flash on refresh
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="mt-auto flex w-full cursor-pointer items-center justify-between rounded-lg border primary-border-color px-4 py-2.5 text-sm text-zinc-700 duration-150 hover:bg-zinc-50"
    >
      <span>{isDark ? "Light theme" : "Dark theme"}</span>
      <span className="text-xl">
        {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
      </span>
    </button>
  );
}

export default ThemeToggle;
