"use server";

import { cookies } from "next/headers";

export const getMe = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  if (!accessToken) {
    return {
      success: false,
      message: "user not logged in",
    };
  }

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/users/me`, {
    headers: {
      cookie: `accessToken=${accessToken}`,
    },
    cache: "force-cache",
    next: {
        revalidate: 60 * 60 * 24, // 1 day
        tags: ["my-profile"]
    }
  });

  const result = await res.json();
  console.log(result, "result");

  return result;
};
