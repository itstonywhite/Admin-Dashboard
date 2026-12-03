import clsx from "clsx";
import toast from "react-hot-toast";
import Modal from "@/components/common/Modal";
import { HiOutlineTrash } from "react-icons/hi2";

function RemoveProductIcon({ product, handler, className }) {
  return (
    <Modal
      title="Delete Product"
      Trigger={
        <button
          aria-label="Delete product"
          className={clsx("cursor-pointer text-xl text-red-500", className)}
        >
          <HiOutlineTrash className="text-xl" />
        </button>
      }
      onSubmit={() => {
        handler(product.id);
        toast.success("Product deleted");
      }}
    >
      <div className="flex flex-col items-center justify-center">
        Are you sure you want to delete
        <span>
          <kbd className="px-2 py-1 rounded-md mx-1 bg-red-500/15 font-black! text-red-500">
            {product.title}
          </kbd>
          permanently?
        </span>
      </div>
    </Modal>
  );
}

export default RemoveProductIcon;
