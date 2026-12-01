'use server'
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { ChangePasswordSchema, ChangePasswordType } from "../schema/ChangePassword.Schema";
import { cookies } from "next/headers";
export default async function ChangePasswordAction(values: ChangePasswordType) {
    const validation = ChangePasswordSchema.safeParse(values)
    if (!validation.success) {
        const errors: Record<string, string> = {}
        validation.error.issues.forEach((issue) => {
            const path = issue.path[0] as string
            const message = issue.message
            if (path && !errors[path]) {
                errors[path] = message;
            }
            return { success: false, message: "Validation failed", errors }
        })
    }
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;
    if (!token) {
        throw new Error("User is not authenticated");
    }
    try {

        const option: AxiosRequestConfig = {
            url: 'https://ecommerce.routemisr.com/api/v1/users/changeMyPassword',
            method: 'PUT',
            headers: {
                token
            },
            data:
                validation.data

        }
        const { data } = await axios.request(option)

        if (data?.message === "success" || data?.statusMsg === "success" || data?.token) {
            console.log("changeMyPassword response:", data);
            return {
                success: true,
                message: "Password updated successfully",
                data,
            };
        }
        return {
            success: false,
            message: data?.message || "Change password failed",
        };
    } catch (error) {
        if (error instanceof AxiosError) {
            const errorMessage = error.response?.data.message
            return {
                success: false,
                message: errorMessage || "failed to change password",
                errors: error.response?.data.message
            };

        }
        return {
            success: false,
            message: 'Failed to change password',
        };
    }
}