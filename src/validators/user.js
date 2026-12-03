import * as z from "zod";
import { requiredString } from "./helpers";

const IRAN_MOBILE = /^(\+98|0098|0)9\d{9}$/;
// E.164-style numbers, with or without "+" (covers US numbers such as 2125550147)
const INTERNATIONAL_PHONE = /^\+?[1-9]\d{7,14}$/;

const normalizePhone = (value) => value.replace(/[\s().-]/g, "");

const userSchema = z.object({
  userName: requiredString("Username")
    .min(3, "Username must be at least 3 characters")
    .max(15, "Username must be at most 15 characters")
    .regex(
      /^[A-Za-z0-9_.]+$/,
      "Username can only contain English letters, numbers, _ and .",
    )
    .refine((v) => !/^\d+$/.test(v), "Username cannot be only numbers"),
  fullName: requiredString("Full name")
    .min(3, "Full name must be at least 3 characters")
    .max(35, "Full name must be at most 35 characters")
    .regex(
      /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '’.-]+[A-Za-zÀ-ÖØ-öø-ÿ]+)*\.?$/,
      "Full name can only contain English letters, spaces, hyphens, apostrophes and periods",
    ),
  email: requiredString("Email").email("Enter a valid email address"),
  phoneNumber: requiredString("Phone number").refine((value) => {
    const phone = normalizePhone(value);
    return IRAN_MOBILE.test(phone) || INTERNATIONAL_PHONE.test(phone);
  }, "Enter a valid phone number (e.g. (212) 555-0147, +1 212 555 0147 or 0912 345 6789)"),
  role: z.object(
    {
      value: z.enum(["USER", "ADMIN", "SUPPORT"], {
        error: "User role is required",
      }),
    },
    { error: "User role is required" },
  ),
});

export default userSchema;
