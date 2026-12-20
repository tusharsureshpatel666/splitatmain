import { ReactNode } from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import DashNav from "./components/DashNav";


import Providers from "./components/provider";
import MainMobileFooter from "../chat/components/MainMobileFooter";
import Footer from "./store/[id]/components/Footer";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default async function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const session = await auth();

  if (!session?.user) {
    redirect("/signin");
  }

  return (
    <div className="">
      <DashNav />
      

      <div className="max-w-7xl px-3 md:px-4  py-4 min-h-[90vh]  flex justify-center  mx-auto ">
        <Providers>{children}</Providers>
      </div>
      
      
      <MainMobileFooter />
    </div>
  );
}
