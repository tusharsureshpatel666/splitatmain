"use client";

import { Button } from "@/components/ui/button";

import {  MessageCircle, Plus } from "lucide-react";

import Image from "next/image";
import Link from "next/link";


import Userbtn from "@/app/components/login/userbtn";


const DashNav = () => {
  


  return (
    <div
      className="
        sticky top-0 z-50
        flex justify-between items-center
        px-4 py-4
        md:px-6 md:py-5
        lg:px-9 lg:py-6
         backdrop-blur-lg
      "
    >
      <Link href="/dashboard" className="flex gap-2 items-center ">
        <Image src="/logo.svg" alt="logo"width={"30"} height={"30"} />

        <span className="text-lg font-bold tracking-tight">
          Nisrent<span className="text-[#7957e8]">.</span>
        </span>
      </Link>

      <div className="flex gap-3 items-center">
   
        <Link href={"/dashboard/addstore"} className="md:flex hidden">
          <Button className="rounded-md lg:rounded-md cursor-pointer font-semibold flex items-center gap-2">
            <Plus className="w-5 h-5" />
            <span className="hidden lg:inline">List Your Store</span>
          </Button>
        </Link>

      <Link href={"/chat/conversation"}>
          <Button
            className="relative rounded-md px-5 py-5"
            variant={"secondary"}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden lg:flex">Message</span>
            {/* {count > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full min-w-[18px] text-center">
                {count}
              </span>
            )} */}
          </Button>
        </Link>
        

        <Userbtn />
      </div>
    </div>
  );
};

export default DashNav;
