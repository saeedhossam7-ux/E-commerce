'use server'

import { cookies } from "next/headers";
import { ChangeInformationSchemaType } from "../schema/ChangeInformation.Schema";
import axios, { AxiosRequestConfig } from "axios";

export default async function ChangeInformation(values: ChangeInformationSchemaType) {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value || null
    
    if (!token) {
        throw new Error("User is not authenticated")
    }
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/users/updateMe/`,
            method: 'PUT',
            headers: {
                token
            },
            data: {
                values
            }
        }
        const { data } = await axios.request(options)
        return data
    } catch (error) {
        throw error
    }
}