import { authClient } from "@/lib/auth-client";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string;
  role?: string;
  phone?: string;
  bio?: string;
  credits?: number;
  createdAt: string | Date;
  updatedAt: string | Date;
};


interface AuthUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface ExtendedUser extends AuthUser {
  role?: string;
  phone?: string;
  bio?: string;
  credits?: number;
}

export const accessUser = async (): Promise<UserProfile | null> => {
  try {
    const result = await authClient.getSession();
    if (result.error || !result.data) {
      return null;
    }
    const user = result.data.user as ExtendedUser;

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      emailVerified: user.emailVerified,
      image: user.image ?? undefined,
      role: user.role ?? "user",
      phone: user.phone,
      bio: user.bio,
      credits: user.credits ?? 0,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return null;
  }
};

export const accessToken = async (): Promise<string | null> => {
  try {
    const result = await authClient.token();
    if (result.error || !result.data) {
      return null;
    }

    return result.data.token ?? null;
  } catch (error) {
    console.error("Failed to fetch token:", error);
    return null;
  }
};

export const getToken = accessToken;
