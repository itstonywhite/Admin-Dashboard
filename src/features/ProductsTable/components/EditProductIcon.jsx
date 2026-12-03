import clsx from "clsx";
import { useState } from "react";
import toast from "react-hot-toast";
import { BiEdit } from "react-icons/bi";
import { validate } from "@/utils/validate";
import Modal from "@/components/common/Modal";
import productSchema from "@/validators/product";
import AddProductsFields from "./AddProductsFields";

function EditProductIcon({ product, onSave, className }) {
  const [draft, setDraft] = useState(product);

  return (
    <Modal
      title="Edit Product"
      Trigger={
        <button
          aria-label="Edit product"
          className={clsx("cursor-pointer text-xl text-green-500", className)}
        >
          <BiEdit className="text-xl" />
        </button>
      }
      onSubmit={() => {
        const result = validate(productSchema, draft);
        if (!result.success) return false;

        onSave({ ...draft, ...result.data });
        toast.success("Product updated");
      }}
      onOpen={() => setDraft(product)}
    >
      <AddProductsFields newProduct={draft} onChange={setDraft} />
    </Modal>
  );
}

export default EditProductIcon;
