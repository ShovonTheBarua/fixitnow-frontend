"use server";

import { cookies } from "next/headers";

export const getNewAccessToken = async () => {
  const cookiesStore = await cookies();
  const refreshToken = cookiesStore.get("refreshToken")?.value;

  if (!refreshToken) {
    return {
      success: false,
      message: "user not logged in",
    };
  }

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/auth/refresh`, {
    method: "POST",
    headers: {
      cookie: `refreshToken=${refreshToken}`,
    },
    cache: "no-store",
  
});

  const result = await res.json();
  console.log(result, "result");

  return result;
};
