import * as z from "zod";
import { requiredNumber, requiredString } from "./helpers";

const productSchema = z.object({
  title: requiredString("Product title")
    .min(3, "Product title must be at least 3 characters")
    .max(60, "Product title must be at most 60 characters"),
  price: requiredNumber("Price").refine(
    (n) => n >= 0,
    "Price cannot be negative",
  ),
  entity: requiredNumber("Stock")
    .refine((n) => Number.isInteger(n), "Stock must be a whole number")
    .refine((n) => n >= 0, "Stock cannot be negative"),
});

export default productSchema;
