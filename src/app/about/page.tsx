"use client";

import Image from "next/image";
import React, { useState } from "react";

export default function About() {
  const [Question, setQuestion] = useState("");

  function submit() {
    if (Question.trim() !== "") {
      alert("Submitted successfully!");
      setQuestion("");
    }
  }
  return (
    <div>
      <h1 className="text-center text-2xl sm:text-5xl font-extrabold sm:font-semibold pt-10 text-shadow-blue-600 text-shadow-2xs text-inherit">
        ABOUT MOHAMMAD AQA
      </h1>
      <div className="flex items-center justify-center pt-10">
        <div className="p-10 border-2 border-gray-300 rounded-4xl sm:w-250 w-100 h-auto flex flex-col gap-2">
          <details className="text-gray-400">
            <summary className="">
              <span className="font-semibold hover:text-gray-300 hover:cursor-pointer">
                Short Biography
              </span>
            </summary>
            <p className="mt-5">
              My name is Mohammad Aqa Qadiri and I am from Afghanistan
              <Image
                src={"/Af.jpg"}
                alt="Afghanistan flag"
                width={50}
                height={10}
                className="inline-block align-middle ml-1"
              />{" "}
              . I am 17 years old and my hometown is Ghazni
              <br />
              Afghanistan. I was born in a normal family and I did not have a
              rich father, and still we have a normal family. But I do not tend
              to
              <br />
              live like this forever! I learned English language from 2022 to
              2025 and I taught English for about 6 months.
            </p>
            <Image
              src={"/muaqa.jpg"}
              alt="MA bio"
              width={120}
              height={100}
              title="Mohammad Aqa 2024"
              className="mt-3 flex mx-auto"
            />
          </details>
          <details className="text-gray-400">
            <summary>
              <span className="font-semibold hover:text-gray-300 hover:cursor-pointer">
                Interests
              </span>
            </summary>
            <p className="mt-5">
              Traveling is one of my most favorite things to do. I really love
              to explore new places, meet different people and experience
              different cultures.
              <br />I also like:
              <br />
              Working with computer,
              <br />
              Watching movies,
              <br />
              Singing,
              <br />
              Writing,
              <br /> and unlike most of the people,
              <br />I do not like shopping that much!{" "}
            </p>
          </details>
          <details className="text-gray-400">
            <summary>
              <span className="font-semibold hover:text-gray-300 hover:cursor-pointer">
                My personality
              </span>
            </summary>
            <p className="mt-5">
              I am definitely a serious, kind, confident, perfectionist and a
              good lecturer!
            </p>
          </details>
          <details className="text-gray-400">
            <summary>
              <span className="font-semibold hover:text-gray-300 hover:cursor-pointer">
                My message for visitors
              </span>
            </summary>
            <p className="mt-5">
              If you want to make the journey of your success clear and simple,
              <br />
              You should specify what you really want, cause if you move without
              any
              <br />
              goal, one day you will get frustrated along the way and quit.
              <Image
                src={"/path.png"}
                alt="Clear journey"
                width={100}
                height={10}
                title="Clear path"
                className="flex sm:float-end sm:-mt-16 mt-10 ml-30 sm:mr-15"
              />
              <br />
              <br />
              <span className="">
                Know what you want and what you are really looking for?
              </span>
            </p>
          </details>
        </div>
      </div>
      <div className="flex flex-col gap-10 items-center mt-10">
        <input
          type="text"
          placeholder="Ask any question!"
          value={Question}
          onChange={(take) => setQuestion(take.target.value)}
          className="pl-5 sm:w-200 w-90 h-12 border-2 border-gray-300 rounded-full outline-none hover:shadow hover:shadow-gray-300 placeholder:text-gray-400 text-gray-400"
        />
        <div className="flex gap-10">
          <button
            onClick={submit}
            className="bg-purple-600 w-30 h-10 rounded-full text-white hover:bg-transparent hover:border hover:border-purple-600 hover:text-black hover:cursor-pointer duration-500 active:bg-purple-600/50 active:text-white"
          >
            Send
          </button>
          <button
            onClick={() => setQuestion("")}
            className="bg-red-600 w-30 h-10 rounded-full text-white hover:bg-transparent hover:border hover:border-red-600 hover:text-black hover:cursor-pointer active:bg-red-600/50 duration-500 active:text-white"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
