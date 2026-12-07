import z from "zod";

export const ChangeInformationSchema = z.object({
    name: z.string().nonempty('Name is required').min(3, { message: "Name must be at least 3 characters long" }).max(20, { message: "Name must be at most 20 characters long" }),
    email: z.string().nonempty('Email is required').pipe(z.email('Invalid email address')),
     phone: z
        .string()
        .nonempty("Phone number is required")
        .regex(/(\+2)?01[0125][0-9]{8}$/, "Oops! Invalid Egyptian phone number"),
})

export type ChangeInformationSchemaType = z.infer<typeof ChangeInformationSchema>;