import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Email is invalid"),
  password: z
    .string()
    .regex(
      /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
      "Password must be 8 digit  and must have at least 1 uppercase, lowercase, number and special character"
    ),
});
