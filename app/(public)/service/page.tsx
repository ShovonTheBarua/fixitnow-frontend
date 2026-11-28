import { getMe } from "@/service/getMe";
import React, { Suspense } from "react";
import Loading from "../../loading";

const ServicePage = async () => {
  const user = await getMe();

  console.log(user);
  return <div>service</div>;
};

export default ServicePage;
