import clsx from "clsx";
import { formatCurrency } from "@/utils/format";
import { useState } from "react";
import { Link } from "react-router";
import { MdOpenInNew } from "react-icons/md";
import Table from "@/components/common/Table/Table";
import EditProductIcon from "./components/EditProductIcon";
import RemoveProductIcon from "./components/RemoveProductIcon";
import { products, productsTableHeadRow } from "@/data/products";
import TableRow from "@/components/common/Table/elements/TableRow";
import TableBody from "@/components/common/Table/elements/TableBody";
import TableCell from "@/components/common/Table/elements/TableCell";
import TableHead from "@/components/common/Table/elements/TableHead";
import ChangeVisibilityIcon from "./components/ChangeVisibilityIcon";
import TableHeadCell from "@/components/common/Table/elements/TableHeadCell";

const ITEMS_PER_PAGE = 5;

function ProductsTable() {
  const [lastProducts, setLastProducts] = useState(() =>
    [...products].slice(0, ITEMS_PER_PAGE),
  );
  const [allProducts, setAllProducts] = useState([...products]);

  const isProductAvailable = allProducts.length !== 0;

  const Buttons = () => {
    return (
      <Link
        to="/products"
        className="hover:text-blue-400 text-blue-500 flex-center gap-1 delay-75"
      >
        <span> Products page </span>
        <MdOpenInNew />
      </Link>
    );
  };

  const removeProduct = (id) => {
    setAllProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const editProduct = (updatedProduct) => {
    setAllProducts((prev) =>
      prev.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product,
      ),
    );
  };

  const changeProductVisibility = (id) => {
    setAllProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, isPublished: !product.isPublished }
          : product,
      ),
    );
  };

  return (
    <div>
      <Table
        header={{ title: "Product List", Buttons: Buttons }}
        hasItems={isProductAvailable}
        pagination={{
          items: allProducts,
          setItems: setLastProducts,
          itemsPerPage: ITEMS_PER_PAGE,
        }}
      >
        {isProductAvailable ? (
          <>
            <TableHead>
              {productsTableHeadRow.map((row) => (
                <TableHeadCell key={row}>{row}</TableHeadCell>
              ))}
            </TableHead>

            <TableBody>
              {lastProducts.map((product) => (
                <TableRow key={product.id} labels={productsTableHeadRow}>
                  <TableCell>
                    {product.id.length > 10
                      ? `${product.id.slice(0, 10)}...`
                      : product.id}
                  </TableCell>
                  <TableCell>{product.title}</TableCell>
                  <TableCell>
                    <p
                      className={clsx(
                        product.isPublished ? "success-badge" : "danger-badge",
                        "badge",
                      )}
                    >
                      {product.isPublished ? "Public" : "Private"}
                    </p>
                  </TableCell>
                  <TableCell>
                    {formatCurrency(product.price)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <RemoveProductIcon
                        product={product}
                        handler={removeProduct}
                      />
                      <ChangeVisibilityIcon
                        product={product}
                        handler={changeProductVisibility}
                      />
                      <EditProductIcon product={product} onSave={editProduct} />
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </>
        ) : (
          <h2 className="text-center text-lg font-bold text-red-400 mb-2">
            No products found.
          </h2>
        )}
      </Table>
    </div>
  );
}

export default ProductsTable;
