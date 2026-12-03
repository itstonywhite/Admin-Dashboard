import toast from "react-hot-toast";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import { validate } from "@/utils/validate";
import Modal from "@/components/common/Modal";
import productSchema from "@/validators/product";
import { CiGrid41, CiViewTable } from "react-icons/ci";
import TitleSection from "@/components/common/TitleSection";
import ProductGridView from "@/features/ProductsView/ProductGridView";
import ProductTableView from "@/features/ProductsView/ProductTableView";
import AddProductsFields from "@/features/ProductsTable/components/AddProductsFields";
import useTitle from "@/hooks/useTitle";

const EMPTY_PRODUCT = {
  title: "",
  description: "",
  price: "",
  img: `${import.meta.env.BASE_URL}images/product-img.png`,
  isPublished: false,
  entity: "",
};

function Products() {
  useTitle("Products");
  const [allProducts, setAllProducts] = useState([...products]);
  const [newProduct, setNewProduct] = useState(EMPTY_PRODUCT);
  const [layoutType, setLayoutType] = useState("TABLE");

  const toggleLayout = () => {
    setLayoutType((prev) => (prev === "TABLE" ? "GRID" : "TABLE"));
  };

  // Keep the insertion order in state (oldest to newest).
  // Grid view keeps its existing newest-first presentation.
  const newestFirstProducts = useMemo(
    () => [...allProducts].reverse(),
    [allProducts],
  );

  const createNewProduct = () => {
    const result = validate(productSchema, newProduct);
    if (!result.success) return false;
    setAllProducts((prev) => [
      ...prev,
      { ...newProduct, ...result.data, id: crypto.randomUUID() },
    ]);
    setNewProduct(EMPTY_PRODUCT);
    toast.success("Product created");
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

  const Buttons = (
    <>
      <button
        onClick={toggleLayout}
        className="text-2xl size-10 flex-center bg-chip text-chip-text
      *:stroke-1 rounded-md hover:bg-chip-hover active:scale-90 active:bg-chip 
      duration-150 transition-all primary-border-color border cursor-pointer shadow"
      >
        {layoutType === "TABLE" ? <CiGrid41 /> : <CiViewTable />}
      </button>
      <Modal
        title="Create New Product"
        onSubmit={createNewProduct}
        Trigger={
          <button className="primary-bg px-3 py-1.5">Create Product</button>
        }
        onCancel={() => setNewProduct(EMPTY_PRODUCT)}
      >
        <AddProductsFields newProduct={newProduct} onChange={setNewProduct} />
      </Modal>
    </>
  );

  return (
    <>
      <TitleSection title="Products" buttons={Buttons} />
      <section className="mt-10 w-full! min-w-full!">
        {layoutType === "TABLE" ? (
          <ProductTableView
            products={allProducts}
            onRemove={removeProduct}
            onToggleVisibility={changeProductVisibility}
            onEdit={editProduct}
          />
        ) : (
          <ProductGridView
            products={newestFirstProducts}
            onRemove={removeProduct}
            onToggleVisibility={changeProductVisibility}
            onEdit={editProduct}
          />
        )}
      </section>
    </>
  );
}

export default Products;
