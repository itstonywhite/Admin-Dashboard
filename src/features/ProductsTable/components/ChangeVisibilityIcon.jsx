import clsx from "clsx";
import toast from "react-hot-toast";
import { HiEye } from "react-icons/hi2";
import Modal from "@/components/common/Modal";

function ChangeVisibilityIcon({ product, handler, className }) {
  return (
    <Modal
      title="Change visibility"
      Trigger={
        <button
          aria-label="Change visibility"
          className={clsx("cursor-pointer text-xl text-sky-500", className)}
        >
          <HiEye className="text-xl" />
        </button>
      }
      onSubmit={() => {
        handler(product.id);
        toast.success(`Product is now ${product.isPublished ? "private" : "public"}`);
      }}
    >
      <div className="flex items-center justify-center">
        <p>
          Are you sure you want to make this product{" "}
          <span
            className={clsx(
              product.isPublished ? "text-blue-500" : "text-green-500",
            )}
          >
            <strong>{product.isPublished ? "private" : "public"}</strong>
          </span>
          ?
        </p>
      </div>
    </Modal>
  );
}

export default ChangeVisibilityIcon;
