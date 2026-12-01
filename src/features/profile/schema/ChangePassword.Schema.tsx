import {z} from "zod";
export const ChangePasswordSchema =z.object({
    currentPassword:z.string().nonempty('Password is required'),
    password: z
    .string()
    .nonempty("NewPassword is required")
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
      "Password must contain at least one special character",
    ),
    rePassword:z.string().nonempty("Please confirm your password")
}).refine((data) => data.password === data.rePassword, {
  path: ["ConfirmNewPassword"],
  error: "Passwords do not match",})
 export type ChangePasswordType = z.infer<typeof ChangePasswordSchema>