import * as z from "zod";

export const requiredNumber = (label) =>
  z.preprocess(
    (v) => (String(v ?? "").trim() === "" ? undefined : Number(v)),
    z.number({
      error: (issue) =>
        issue.input === undefined
          ? `${label} is required`
          : `${label} must be a number`,
    }),
  );

export const requiredString = (label) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`);
