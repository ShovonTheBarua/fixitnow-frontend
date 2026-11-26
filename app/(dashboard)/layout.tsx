import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    const user = await getMe();
  return (
    <>
      {/* navbar */}
      <Navbar user={user} />
      {children}
      {/* footer */}
    </>
  );
};

export default DashboardLayout;
