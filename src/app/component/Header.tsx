"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const manavigation = [
  { id: 1, title: "Home", href: "/" },
  { id: 2, title: "About", href: "/about" },
  { id: 3, title: "Projects", href: "/prozha" },
  { id: 4, title: "Contact", href: "/contact" },
];

export default function Header() {
  const path = usePathname();
  return (
    <div className="p-5 flex gap-35 sm:gap-0 sm:justify-between sm:items-center sm:sticky sm:top-0 sm:z-50 sm:bg-white">
      <div className="">
        <Image
          src={"/purl.png"}
          title="Mohammad Aqa.com"
          alt="MA.com logo"
          width={150}
          height={19}
          className="sm:w-30 w-25"
        />
      </div>
      <div className="hidden sm:flex sm:gap-20 font-bold text-gray-400 items-center">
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
          href={"https://wa.me/93775083475?utm_source=chatgpt.com"}
          target="_blank"
        >
          <button className="bg-purple-600 sm:w-60 w-50 h-12 rounded-full text-white hover:cursor-pointer hover:bg-transparent hover:shadow-purple-600 hover:shadow hover:text-black active:bg-purple-500 active:text-white">
            Message Mohammad Aqa
          </button>
        </Link>
      </div>
    </div>
  );
}
