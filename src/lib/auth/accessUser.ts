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
    const newUser = result.data.user as ExtendedUser;

    const user =  {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      emailVerified: newUser.emailVerified,
      image: newUser.image ?? undefined,
      role: newUser.role ?? "user",
      phone: newUser.phone,
      bio: newUser.bio,
      credits: newUser.credits ?? 0,
      createdAt: newUser.createdAt,
      updatedAt: newUser.updatedAt,
    };

    return user;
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
