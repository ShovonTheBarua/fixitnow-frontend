"use server";
import { createProfileState } from "@/lib/type";
import { profileSchema } from "@/lib/validation/profile";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const CreateProfile = async (
  prevState: createProfileState,
  formData: FormData,
) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const formResult = profileSchema.safeParse({
    image: formData.get("image"),
    skills: formData.get("skills"),
    experience: formData.get("experience"),
    pricing: formData.get("pricing"),
  });

  if (!formResult.success) {
    console.log(formResult.error.issues[0].message, "zod error");
    return { success: false, message: formResult.error.issues[0].message };
  }

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/profile`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify(formResult.data),
    },
  );

  const result = await res.json();

  return result;

  // console.log(result, "zod result");
};

export const UpdateProfile = async (
  profileId: string,
  prevState: createProfileState,
  formData: FormData,
) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const formResult = profileSchema.safeParse({
    image: formData.get("image"),
    skills: formData.get("skills"),
    experience: formData.get("experience"),
    pricing: formData.get("pricing"),
  });

  if (!formResult.success) {
    console.log(formResult.error.issues[0].message, "zod error");
    return { success: false, message: formResult.error.issues[0].message };
  }

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/profile`,
    {
      method: "PUT",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify(formResult.data),
    },
  );

  const result = await res.json();

  if (result.success) {
    revalidatePath("/dashboard/technician/profile");
  }
  return result;
};
