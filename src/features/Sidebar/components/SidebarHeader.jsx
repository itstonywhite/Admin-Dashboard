import { Link } from "react-router";
import { IoClose } from "react-icons/io5";

function SidebarHeader({ onClose }) {
  const imgSrc = `${import.meta.env.BASE_URL}images/logo.png`;
  return (
    <div className="flex items-center justify-between pb-6 border-b primary-border-color">
      <Link to="/" onClick={onClose} className="flex items-center gap-3">
        <img src={imgSrc} alt="logo" className="size-6" />
        <span className="font-black text-zinc-900">Admin Panel</span>
      </Link>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="-my-1 flex-center size-8 cursor-pointer rounded-md text-xl text-zinc-500 duration-150 hover:bg-zinc-100 lg:hidden"
      >
        <IoClose />
      </button>
    </div>
  );
}

export default SidebarHeader;
