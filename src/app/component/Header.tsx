"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";


const manavigation = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "About", href: "/about" },
  { id: 3, title: "Projects", href: "/prozha" },
  { id: 4, title: "Contact", href: "/contact" },
];

export default function Header() {
  const [menu, setmenu] = useState(false)
  const path = usePathname();

  const menus = () => {
    setmenu(!menu)
  }
  return (
   <div className="">
     <div className="sm:p-5, p-10 flex items-center justify-between sticky top-0 z-50 bg-white/50 sm:p-5">
      <div className="">
       <Link href={"/"}>
        <Image
          src={"/purl.png"}
          title="Mohammad Aqa.com"
          alt="MA.com logo"
          width={150}
          height={19}
          className="sm:w-30 w-25"
        />
       </Link>
      </div>
      <div className="hidden md:flex sm:gap-20 font-bold text-gray-400 items-center">
        {manavigation.map((ctrl) => (
          <div className="" key={ctrl.id}>
            <Link
              href={ctrl.href}
              className={
                path === ctrl.href
                  ? "bg-transparent border-2 text-purple-600 border-purple-600 rounded-full flex w-20 h-10 items-center justify-center"
                  : "hover:text-gray-300"
              }
            >
              {ctrl.title}
            </Link>
          </div>
        ))}
      </div>
      <div className="">
        <Link
          href={"/"}
        >
          <button className="bg-purple-600 sm:flex items-center justify-center hidden sm:w-60 w-50 h-12 rounded-full text-white hover:cursor-pointer hover:bg-transparent hover:shadow-purple-600 hover:shadow hover:text-black active:bg-purple-500 active:text-white">
            Message Mohammad Aqa
          </button>
        </Link>
        <button onClick={menus} className="hover:cursor-pointer sm:hidden">
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
          {menu && (
        <div className="sm:flex sm:gap-20 font-bold text-gray-400 items-center flex flex-col gap-5">
        {manavigation.map((ctrl) => (
          <div className="" key={ctrl.id}>
            <Link
              href={ctrl.href}
              className={
                path === ctrl.href
                  ? "bg-transparent border-2 text-purple-600 border-purple-600 rounded-full flex w-20 h-10 items-center justify-center"
                  : "hover:text-gray-300"
              }
            >
              {ctrl.title}
            </Link>
          </div>
        ))}
      </div>
      )}
   </div>
  );
}
