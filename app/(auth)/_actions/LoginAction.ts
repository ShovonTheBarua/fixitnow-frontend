"use server";

import { LoginState } from "@/lib/type";
import { Replace } from "lucide-react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const LoginAction = async (
  prevState: LoginState,
  formData: FormData,
) => {
  const payload = {
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/auth/login`, {
    method: "Post",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const result = await res.json();

  if (result.success) {
    const cookiesStore = await cookies();
    cookiesStore.set("accessToken", result.data.accessToken, {
      secure: true,
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    });

    cookiesStore.set("refreshToken", result.data.refreshToken, {
      secure: true,
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    });

    redirect("/dashboard", "replace");
  }

  return result;
};

export const RegisterAction = async (formData: FormData) => {
  //   const payload = {
  //     name: formData.get("name"),
  //     email: formData.get("email"),
  //     password: formData.get("password"),
  //     role: formData.get("role"),
  //   };
  //   console.log(payload.name);
};
