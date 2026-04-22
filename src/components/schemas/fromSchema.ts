import { z } from "zod";

export const formSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Invalid phone"),
  username: z.string().min(3, "Username required"),
  password: z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/\d/, "Password must contain at least one number"),
  confirmPassword: z.string(),
  companyName: z.string().min(1, "Company name required"),
  companySize: z.enum(["solo", "2-10", "11-50", "51+"]),
  
  website: z
    .string()
    .optional()
    .or(z.literal("")), // allows empty field

}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type FormData = z.infer<typeof formSchema>;