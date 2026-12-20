"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import Link from "next/link";
import React from "react";
import { FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Contact() {
  return (
    <div>
      <div className="mx-auto test-bg sm:w-200 w-95 sm:h-125 h-110 rounded-3xl sm:mt-0 mt-20">
        <motion.div
        initial={{y: 30, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 2}}
        className="p-20 flex flex-col gap-5 pl-25 sm:pl-65">
          <div className="flex items-center gap-5">
            <figure>
              <MdEmail size={30} color="white" />
            </figure>
            <Link
              href="https://mail.google.com/mail/?view=cm&fs=1&to=maqa94625@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white sm:text-2xl hover:text-gray-300"
            >
              maqa94625@gmail.com
            </Link>
          </div>
          <div className="flex items-center gap-5">
            <figure>
              <Phone size={30} color="white" />
            </figure>
            <figcaption className="text-white sm:text-2xl">
              +93795804426
            </figcaption>
          </div>
          <div className="flex items-center gap-5">
            <figure>
              <FaYoutube size={30} color="white" />
            </figure>
            <Link
              href={"https://www.youtube.com/channel/UCke33kCPonC23s_LTkzw6BA"}
              target="_blank"
              className="text-white sm:text-2xl hover:text-gray-300"
            >
              Mohammad Aqa
            </Link>
          </div>
        </motion.div>
        <motion.div
        initial={{y: 30, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 2}}
        className="flex gap-10 items-center justify-center mt-1">
          <Link
            href={"/"}
            className="text-white text-sm sm:text-2xl font-semibold hover:text-transparent hover:[-webkit-text-stroke:0.5px_white] transition"
          >
            HOME
          </Link>
          <Link
            href={"/about"}
            className="text-white text-sm sm:text-2xl font-semibold hover:text-transparent hover:[-webkit-text-stroke:0.5px_white] transition"
          >
            ABOUT
          </Link>
          <Link
            href={"/prozha"}
            className="text-white text-sm sm:text-2xl font-semibold hover:text-transparent hover:[-webkit-text-stroke:0.5px_white] transition"
          >
            PROJECTS
          </Link>
          <Link
            href={"/contact"}
            className="text-white, text-sm sm:text-2xl font-semibold [-webkit-text-stroke:0.5px_white] text-transparent hover:text-transparent transition"
          >
            CONTACT
          </Link>
        </motion.div>
        <motion.h1
        initial={{y: 30, opacity: 0}}
        animate={{y: 0, opacity: 1}}
        transition={{duration: 2}}
        className="text-transparent text-3xl sm:text-6xl font-chalky text-center mt-12 animate-pulse [-webkit-text-stroke:0.5px_#00FFFF]">
          MAqa.ma
        </motion.h1>
      </div>
    </div>
  );
}
