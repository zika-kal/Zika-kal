import { z } from "zod";

export const passwordInputSchema = z.string().min(1);
