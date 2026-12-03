import toast from "react-hot-toast";

export function validate(schema, data) {
  const result = schema.safeParse(data);
  if (!result.success) {
    toast.error(result.error.issues[0].message, { id: "validation-error" });
  }
  return result;
}
