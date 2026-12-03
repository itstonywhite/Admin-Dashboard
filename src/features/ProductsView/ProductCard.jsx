import clsx from "clsx";
import { formatCurrency } from "@/utils/format";
import { BiShoppingBag } from "react-icons/bi";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import EditProductIcon from "../ProductsTable/components/EditProductIcon";
import RemoveProductIcon from "../ProductsTable/components/RemoveProductIcon";
import ChangeVisibilityIcon from "../ProductsTable/components/ChangeVisibilityIcon";

const ProductCard = ({ product, onRemove, onToggleVisibility, onEdit }) => {
  return (
    <article className="w-full duration-15 rounded-md hover:border-zinc-400/90! p-4  space-y-3 border primary-border-color bg-surface">
      <header className="h-50 w-full flex-center overflow-hidden! rounded-lg">
        <img
          src={product.img}
          className="size-full cursor-pointer object-cover duration-150 hover:scale-110  transition-all rounded-lg"
          alt={product.title}
        />
      </header>
      <main className="space-y-2">
        <h2 className="font-bold! line-clamp-2 cursor-pointer">
          {product.title}
        </h2>
        <p className="text-[13px] text-neutral-500 line-clamp-2 h-9.75">
          {product.description}
        </p>

        <div className="flex items-center justify-between gap-1">
          <div
            className={clsx(
              "badge",
              product.isPublished ? "success-badge" : "danger-badge",
            )}
          >
            {product.isPublished ? (
              <>
                <BsEye />
                Published
              </>
            ) : (
              <>
                <BsEyeSlash />
                Hidden
              </>
            )}
          </div>

          <div className="text-xs text-zinc-600 inline-flex gap-1 items-center">
            <BiShoppingBag className="size-4" />
            <span>Stock:</span>
            <span>{product.entity}</span>
          </div>
        </div>
      </main>
      <footer className="flex justify-between flex-col gap-3">
        <div className="flex items-center gap-1">
          <span className="text-lg font-black">
            {formatCurrency(product.price)}
          </span>
        </div>

        <div className="flex items-center gap-2 justify-end">
          <RemoveProductIcon
            product={product}
            handler={onRemove}
            className="hover:bg-gray-100 p-0.5 rounded"
          />
          <ChangeVisibilityIcon
            product={product}
            handler={onToggleVisibility}
            className="hover:bg-gray-100 p-0.5 rounded"
          />
          <EditProductIcon
            product={product}
            onSave={onEdit}
            className="hover:bg-gray-100 p-0.5 rounded"
          />
        </div>
      </footer>
    </article>
  );
};

export default ProductCard;
