import { useState } from "react";
import ProductCard from "./ProductCard";
import Pagination from "@/components/common/Pagination";

const ITEMS_PER_PAGE = 5;

function ProductGridView({ products, onRemove, onToggleVisibility, onEdit }) {
  const [paginatedProducts, setPaginatedProducts] = useState(() =>
    products.slice(0, ITEMS_PER_PAGE),
  );
  const isProductAvailable = products.length !== 0;

  return (
    <>
      {isProductAvailable ? (
        <>
          <div
            className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 xl:grid-cols-5
        min-[1920px]:grid-cols-6 gap-3 xl:gap-1"
          >
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onRemove={onRemove}
                onToggleVisibility={onToggleVisibility}
                onEdit={onEdit}
              />
            ))}
          </div>
          <Pagination
            items={products}
            itemsPerPage={ITEMS_PER_PAGE}
            setItems={setPaginatedProducts}
          />
        </>
      ) : (
        <h2 className="text-center text-lg font-bold text-red-400 mb-2">
          No products found.
        </h2>
      )}
    </>
  );
}

export default ProductGridView;
