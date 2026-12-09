import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Projects() {
  return (
    <div>
      <h1 className="sm:text-5xl text-2xl font-bold text-center pt-10">
        (My <span className="text-red-500">Favorite</span> Platforms)
      </h1>
      <div className="flex flex-col justify-center items-center gap-70 mt-20 w-full min-h-screen ">
        <div className="border-2 p-5 sm:w-100 w-90 h-57 rounded-3xl border-gray-300/40 hover:border-2 hover:border-purple-600/40 flex flex-col sm:gap-7 gap-12">
          <Image
            src={"/YT.jpg"}
            alt="YouTube.com"
            width={350}
            height={10}
            className="cursor-pointer"
          />
          <Link
            href={"https://www.youtube.com/"}
            target="_blank"
            className="text-blue-700 hover:text-red-500 ml-30"
          >
            YouTube.com
          </Link>
          <p>
            YouTube is a good app to connect the world
            <br />
            through videos. You can watch any video
            <br />
            of anywhere around the world.
            <br />
            YouTube also give you the opportunity
            <br />
            to earn money through your videos.
            <br />
            <span className="text-blue-500">
              Click below for more info . . .
            </span>
            <br />
            <Link
              href={"https://youtu.be/eLYizanla8A?si=TqmeHKuEd_hRXEuQ"}
              target="_blank"
              className="underline text-red-500"
            >
              YouTube History
            </Link>
          </p>
        </div>
        <div className="border-2 p-5 sm:w-100 w-90 h-57 rounded-3xl border-gray-300/40 hover:border-2 hover:border-purple-600/40 flex flex-col gap-7">
          <Image
            src={"/Tel.jpg"}
            alt="Telegram.com"
            width={350}
            height={10}
            className="cursor-pointer "
          />
          <Link
            href={"https://web.telegram.org/k/"}
            target="_blank"
            className="text-blue-700 hover:text-red-500  ml-30"
          >
            Telegram.com
          </Link>
          <p>
            Telegram is a good app to connect with your
            <br />
            friends and family. You can chat and call
            <br />
            with anyone in anywhere around the world.
            <br />
            Telegram also give you the opportunity
            <br />
            to earn money through your Channel.
            <br />
            <span className="text-blue-500">
              Click below for more info . . .
            </span>
            <br />
            <Link
              href={
                "https://www.youtube.com/watch?v=dM_3q9cZHYg&utm_source=chatgpt.com"
              }
              target="_blank"
              className="underline text-red-500"
            >
              Telegram History
            </Link>
          </p>
        </div>
        <div className="border-2 p-5 sm:w-100 w-90 h-57 rounded-3xl border-gray-300/40 hover:border-2 hover:border-purple-600/40 flex flex-col gap-7 mt-10">
          <Image
            src={"/Ig.png"}
            alt="Instagram.com"
            width={350}
            height={10}
            className="cursor-pointer"
          />
          <Link
            href={"https://www.instagram.com/?hl=en"}
            target="_blank"
            className="text-blue-700 hover:text-red-500  ml-30"
          >
            Instagram.com
          </Link>
          <p>
            Instagram is a good app to connect with your
            <br />
            world through short and memorable
            <br />
            clips. You can also chat and call with!
            <br />
            Instagram also give you the opportunity
            <br />
            to earn money through your Page.
            <br />
            <span className="text-blue-500">
              Click below for more info . . .
            </span>
            <br />
            <Link
              href={
                "https://www.youtube.com/watch?v=sfqTlk4vDJw&utm_source=chatgpt.com"
              }
              target="_blank"
              className="underline text-red-500"
            >
              Instagram History
            </Link>
          </p>
        </div>
      </div>
      <Image
        src={"/Stars.png"}
        title="YouTube, Telegram & Instagram"
        alt="Three Stars"
        width={900}
        height={100}
        className="flex mx-auto sm:mt-100 mt-80 sm:w-250 w-121 hover:shadow-2xl hover:shadow-purple-600"
      />
    </div>
  );
}
