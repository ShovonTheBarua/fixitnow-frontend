import { getMe } from "@/service/getMe";
import React, { Suspense } from "react";
import Loading from "../loading";

const Homepage = async () => {
  const user = await getMe();

  console.log(user);
  return <div>Homepage</div>;
};

export default Homepage;
