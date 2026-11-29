 import jwt from "jsonwebtoken";
import { JwtPayload } from "jsonwebtoken";
import { cookies } from "next/headers";

export const getMyProfile = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  // const decodedToken = jwtUtils.verifyToken(
  //   accessToken as string,
  //   process.env.JWT_ACCESS_SECRET as string,
  // );

  const decodedToken = jwt.decode(accessToken as string);
  const userId = (decodedToken as JwtPayload).id;

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/profile/${userId}`,
  );

  const result = await res.json();
  console.log(result, " res");
  return result;
};
