import { getMyProfile } from "@/service/getMyprofile";
import { CreateTechProfile } from "../_components/createTechProfile";
import { profile } from "console";

export default async function ProfilePage() {
  const res = await getMyProfile();
  const profile = res.data
  // The user always visits the same URL.
  // The page checks the database through your backend and chooses the mode.
  let isProfileExist = false;
  if (res.success) {
    isProfileExist = true;
  } else if (!res.success) {
    isProfileExist = false;
  }

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        {/* <CreateTechProfile /> */}

        {isProfileExist ? (
          <CreateTechProfile mode="edit" profile={profile} />
        ) : (
          <CreateTechProfile mode="create" />
        )}
      </div>
    </div>
  );
}
