import { useId } from "react";

function AddProductsFields({ newProduct, onChange }) {
  const formId = useId();

  const fields = [
    {
      label: "Product Title",
      key: "title",
      type: "text",
    },
    {
      label: "Visibility",
      key: "isPublished",
      type: "select",
    },
    {
      label: "Stock",
      key: "entity",
      type: "number",
    },
    {
      label: "Product Image",
      key: "img",
      type: "text",
    },
    {
      label: "Price (USD)",
      key: "price",
      type: "number",
    },
    {
      label: "Product Description",
      key: "description",
      type: "textarea",
    },
  ];

  const handleChange = (key, value) => {
    onChange({
      ...newProduct,
      [key]: value,
    });
  };

  return (
    <div className="-mt-2">
      {fields.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={`${formId}-${field.key}`}
            className="modal-field-title"
          >
            {field.label}:
          </label>
          {field.type === "textarea" ? (
            <textarea
              id={`${formId}-${field.key}`}
              value={newProduct[field.key]}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className="block mt-1 mb-2 text-sm min-h-20 p-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow placeholder:text-sm border outline-none primary-border-color w-full"
            />
          ) : field.type === "select" ? (
            <select
              id={`${formId}-${field.key}`}
              className="block mt-1 mb-2 px-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
              value={String(newProduct.isPublished)}
              onChange={(e) =>
                handleChange("isPublished", e.target.value === "true")
              }
            >
              <option value="true">Published</option>
              <option value="false">Unpublished</option>
            </select>
          ) : (
            <input
              type={field.type}
              id={`${formId}-${field.key}`}
              onChange={(e) => handleChange(field.key, e.target.value)}
              value={newProduct[field.key]}
              className="block mt-1 mb-2 px-3 rounded-md bg-linear-to-t from-zinc-100/70 shadow placeholder:text-sm h-10 border outline-none primary-border-color w-full"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default AddProductsFields;
