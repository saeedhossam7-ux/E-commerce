"use server";

import { cookies } from "next/headers";
import { AuthState } from "../store/auth.slice";
import axios, { AxiosRequestConfig } from "axios";
import { ChangeInformationSchemaType } from "../../profile/schema/ChangeInformation.Schema";

export async function setToken(token: string, rememberMe?: boolean,): Promise<void> {
  const cookieStore = await cookies();
  if (rememberMe) {
    cookieStore.set("token", token, {
      httpOnly: true,
      maxAge: 30 * 24 * 60 * 60,
    });
  } else {
    cookieStore.set("token", token, {
      httpOnly: true,
      maxAge: 5 * 60
    });
  }
}
export async function getToken(): Promise<string | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;
  return token;
}
export async function deleteToken(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("token");
}

export async function verifyToken(): Promise<AuthState> {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value || null;

  if (!token) {
    return {
      isAuthentication: false,
      userInfo: null,
    };
  }

  try {
    const options: AxiosRequestConfig = {
      url: "https://ecommerce.routemisr.com/api/v1/auth/verifyToken",
      method: "GET",
      headers: {
        token,
      },
    };

    const { data } = await axios.request(options);
    if (data.message === "verified") {
      const { name, id, role } = data.decoded;
      return {
        isAuthentication: true,
        userInfo: {
          name,
          id,
          role,
        },
      };
    }

    return {
      isAuthentication: false,
      userInfo: null,
    };
  } catch (error) {
    return {
      isAuthentication: false,
      userInfo: null,
    };
  }
}
export async function setUserInfoCookie(user: Record<string, unknown>) {
  const cookieStore = await cookies();
  const rawExisting = cookieStore.get('userInfo')?.value;

  let existingUser: { name?: string; email?: string; phone?: string } = {};
  if (rawExisting) {
    try {
      const parsed = JSON.parse(rawExisting);
      existingUser = {
        name: typeof parsed?.name === 'string' ? parsed.name : undefined,
        email: typeof parsed?.email === 'string' ? parsed.email : undefined,
        phone: typeof parsed?.phone === 'string' ? parsed.phone : undefined,
      };
    } catch {
      existingUser = {};
    }
  }

  // لو وصل كائن فيه .user متداخل، اسحبه كمرجع إضافي
  const nestedUser =
    user?.user && typeof user.user === 'object'
      ? (user.user as Record<string, unknown>)
      : {};

  const pickString = (...candidates: unknown[]) => {
    for (const val of candidates) {
      if (typeof val === 'string' && val.trim().length > 0) {
        return val;
      }
    }
    return undefined;
  };

  const mergedUser = {
    name: pickString(user?.name, nestedUser?.name, existingUser.name) ?? '',
    email: pickString(user?.email, nestedUser?.email, existingUser.email) ?? '',
    phone: pickString(user?.phone, nestedUser?.phone, existingUser.phone) ?? '',
  };

  cookieStore.set('userInfo', JSON.stringify(mergedUser), {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
  });

  return mergedUser;
}
export async function getUserInfoCookie(): Promise<ChangeInformationSchemaType> {
  const cookieStore = await cookies();
  const rawUser = cookieStore.get('userInfo')?.value;

  if (!rawUser) {
    return { name: '', email: '', phone: '' };
  }

  try {
    const parsed = JSON.parse(rawUser);
    return {
      name: typeof parsed?.name === 'string' ? parsed.name : '',
      email: typeof parsed?.email === 'string' ? parsed.email : '',
      phone: typeof parsed?.phone === 'string' ? parsed.phone : '',
    };
  } catch {
    return { name: '', email: '', phone: '' };
  }
}