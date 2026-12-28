import { z } from "zod";

const lowercase = /[a-z]/;
const uppercase = /[A-Z]/;
const digit = /[0-9]/;
const special = /[!@#$%^&*(),.?":{}|<>]/;

export const passwordInputSchema = z
  .string()
  .min(8, { message: "Use at least 8 characters." })
  .refine(
    (value) => lowercase.test(value) && uppercase.test(value) && digit.test(value) && special.test(value),
    {
      message:
        "Choose a password that meets this service's security requirements.",
    }
  );
