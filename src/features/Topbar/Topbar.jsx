import { HiOutlineBars3 } from "react-icons/hi2";
import Divider from "./components/Divider";
import Notifications from "./components/Notifications";
import Profile from "./components/Profile";
import SearchInput from "./components/SearchInput";

function Topbar({ onMenuClick }) {
  return (
    <div className="w-full h-16 md:h-20 relative z-20 border-b primary-border-color bg-surface flex items-center justify-between gap-3 *:flex *:items-center *:gap-3">
      <div className="min-w-0 flex-1 sm:flex-none">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          aria-controls="sidebar"
          className="flex-center size-10 shrink-0 cursor-pointer rounded-lg border primary-border-color text-xl duration-150 hover:bg-zinc-100 lg:hidden"
        >
          <HiOutlineBars3 />
        </button>
        <SearchInput />
      </div>

      <div className="gap-0! shrink-0">
        <Notifications />
        <Divider />
        <Profile />
      </div>
    </div>
  );
}

export default Topbar;
