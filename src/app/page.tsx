"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BsFacebook, BsInstagram, BsYoutube } from "react-icons/bs";
import Typewriter from "typewriter-effect"

export default function Page() {
  const router = useRouter();
  return (
    <div className=""><Typewriter 
                options={{
                  strings: ["MAqa.ma"],
                  autoStart: true,
                  loop: true
                }}
                className="text-gray-400 -rotate-30 ml-10 fixed"
                />
      <div className="grid sm:grid-cols-2 grid-cols-1 w-fit mx-auto pt-10 gap-20">
        <div className="pt-10">
          <div className="relative">
            <p className="font-extralight text-gray-300 font-chalky sm:text-left text-center">
              MA / Mohammad Aqa
            </p>
            <h1 className="sm:text-5xl text-4xl font-semibold leading-13 font-chalky absolute top-10 sm:text-left text-center sm:left-0 left-17">
              Hi, I am MA
              <br />
              the owner of 
              <br />
              <span className="text-red-500">MAqa.ma</span>
            </h1>
            <p className="font-light top-60 absolute sm:text-left text-center">
              I am interested in web development and this is my first web,
              <br />
              therefore I thought it would be better to show my
              <br />
              abilities with an introductory website.
            </p>
          </div>
          <div className="flex absolute sm:top-140 top-150 gap-10">
            <button
              onClick={() => router.push("/about")}
              className="bg-pink-600 w-40 h-12 rounded-full text-white hover:cursor-pointer hover:bg-transparent hover:shadow-pink-600 hover:shadow hover:text-black active:bg-pink-400 active:text-white"
            >
              More about me
            </button>
            <button
              onClick={() => router.push("/prozha")}
              className="bg-pink-600 w-40 h-12 rounded-full text-white hover:cursor-pointer hover:bg-transparent hover:shadow-pink-600 hover:shadow hover:text-black active:bg-pink-400 active:text-white"
            >
              Visit my work
            </button>
          </div>
        </div>
        <div className="">
          <Image
            src={"/maqa.jpg"}
            title="Mohammad Aqa"
            width={350}
            height={10}
            alt="MA"
            className="sm:w-112.5 w-90 sm:h-125 h-100 shadow-2xl shadow-purple-600 relative rounded-3xl sm:mt-0 mt-100"
          />{" "}
          <div className="absolute left-30 sm:left-150 -top-10, top-250 sm:top-120 bg-pink-600/30 w-60 h-60 rounded-sm items-center justify-center flex flex-col gap-5">
            <h1 className="text-white text-center font-bold">
              No <span className="text-2xl">D</span>ream
              <br /> ⇓
              <br />
              No <span className="text-2xl">M</span>otivation to move
            </h1>
            <h1 className="text-white text-center font-bold">
              No <span className="text-2xl">E</span>ffort
              <br /> ⇓
              <br />
              No <span className="text-2xl">P</span>rogress
            </h1>
          </div>
        </div>
      </div>
      <h1 className="sm:text-4xl text-sm font-bold pt-60 text-center">
        What does <span className="text-red-600">Education</span> mean for Me?
      </h1>
      <p className="text-center sm:text-[15px] text-[12px] pt-10 leading-7 font-semibold">
        I, like any other person, have dreams that I want to achieve them,
        <br />
        and I have understood that they are not achievable
        <br />
        unless through education. Therefore, I have planned to use education as
        a force
        <br />
        to achieve my dreams.
      </p>
      <div className="grid sm:grid-cols-2 grid-cols-1 mt-5 mx-auto w-fit sm:gap-15 gap-5">
        <div className="">
          <h1 className="text-center leading-7 text-[12px] sm:text-[15px] font-semibold">
            <span className="text-red-500">For me,</span> education is beyond
            learning, Reading books, teaching and so on.
            <br />
            Education gives you the power to ask question, know yourself,
            <br /> communicate, believe, live right, understand others and so
            forth.
            <br />
            That is why, education means a lot to me.
          </h1>
        </div>
        <div className="">
          <h1 className="text-center leading-7 text-[12px] sm:text-[15px] font-semibold">
            It does not matter what you want to do, use education as a force to
            do it
            <br /> even better and enjoyable. Education is a very attractive
            path,
            <br />
            once you start the path, you cannot quit, cause it gives you the
            confidence
            <br />
            to live and the power to fight with obstacles and difficulties.
          </h1>
        </div>
      </div>
      <h1 className="sm:text-4xl font-semibold text-center pt-30">
        My view about the world as a{" "}
        <span className="text-red-500">teenager!</span>
      </h1>
      <div className="flex items-center justify-center mt-5">
        <div className="p-5 sm:p-0 border-2 rounded-4xl sm:w-250 w-100 h-60 border-gray-400/25 flex items-center justify-center hover:border-2 hover:border-purple-600 hover:shadow hover:shadow-purple-600  text-gray-400 hover:text-black">
          <p className="text-center text-[12px] sm:text-[15px]">
            World has been designed to live in with peace and love. World is a
            beautiful place to live
            <br />
            until we ourselves do not make it bad. To avoid a bad world, first
            we should avoid hatred, enmity, selfishness, Jealousy, wars
            <br />
            and other harmful behaviours that make us cynical about our society.
            I promise you, once you throw all those harmful behaviours
            <br />
            away and replace them with love, you will see completely a different
            view of this world.
            <br />
            Never doubt on the beauty of this world, cause there is no doubt in
            its beauty.
            <br />
            And if you want to see that beauty, you should fill your heart with
            <br />
            love and compassion.
            <br />
          </p>
        </div>
      </div>

      <footer className="p-15 bg-black w-full sm:h-90 h-255 mt-30">
        <div className="flex flex-col sm:flex-row gap-15 sm:gap-30 sm:justify-center  items-center">
          <div className="">
            <h1 className="text-white font-bold">EXPLORE</h1>
            <div className="flex flex-col mt-8 gap-2 items-center justify-center">
              <Link href={"/"} className="text-gray-400 hover:text-gray-100">
                Home
              </Link>
              <Link
                href={"/about"}
                className="text-gray-400 hover:text-gray-100"
              >
                About
              </Link>
              <Link
                href={"/prozha"}
                className="text-gray-400 hover:text-gray-100"
              >
                Projects
              </Link>
              <Link
                href={"/contact"}
                className="text-gray-400 hover:text-gray-100"
              >
                Contact
              </Link>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center">
            <h1 className="text-white font-bold">ABOUT (Mohammad Aqa)</h1>
            <p className="text-gray-400 leading-7 mt-8">
              + A basic <span className="font-bold">photo/video</span> editor
              <br />+ Basic <span className="font-bold">web</span> developer
              <br />+ Knows <span className="font-bold">English</span> language
              <br />+ An average <span className="font-bold">public</span>{" "}
              speaker
            </p>
          </div>
          <div className="">
            <h1 className="text-white font-bold sm:ml-0 ml-20">
              ABOUT MAqa.ma
            </h1>
            <ul className="text-gray-400 list-disc mt-8 sm:ml-0 ml-10">
              <li className="">
                It is completely dedicated to introduce you
                <br /> <span className="font-bold">Mohammad Aqa Qaderi</span>.
              </li>
              <li>
                It took <span className="font-bold">24</span> hours to get
                completed!
              </li>
              <li>
                Provided by <span className="font-bold">Mohammad Aqa</span>
              </li>
              <li>
                <span className="font-bold">Free</span> and{" "}
                <span className="font-bold">simple</span> to use!
              </li>
            </ul>
          </div>
          <div className="">
            <h1 className="text-white font-bold">Follow MA on:</h1>
            <div className="flex gap-5 mt-5">
              <Link
                href={
                  "https://www.youtube.com/channel/UCke33kCPonC23s_LTkzw6BA"
                }
                target="_blank"
              >
                <BsYoutube
                  size={30}
                  className="text-red-600 hover:text-white"
                />
              </Link>
              <Link
                href={
                  "https://www.instagram.com/muhammadqadiri.1?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw=="
                }
                target="_blank"
              >
                <BsInstagram
                  size={30}
                  className="text-pink-600 hover:text-white"
                />
              </Link>
              <Link
                href={"https://www.facebook.com/share/1MvyrQmF5F/"}
                target="_blank"
              >
                <BsFacebook
                  size={30}
                  className="text-blue-600 hover:text-white"
                />
              </Link>
            </div>
          </div>
        </div>
        <p className="text-gray-400 bg-white sm:w-90 w-60 flex items-center justify-center mx-auto text-center sm:mt-24 mt-20 hover:text-yellow-300 animate-pulse">
          © 2026 Created by Mohammad Aqa Qaderi
        </p>
      </footer>
    </div>
  );
}
