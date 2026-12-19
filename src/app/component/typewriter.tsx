"use client"

import Typewriter from "typewriter-effect"
export default function Writer() {
  return (
    <div>
        <Typewriter 
                options={{
                  strings: ["MAqa.ma"],
                  autoStart: true,
                  loop: true
                }}
                className="text-gray-400 -rotate-30 ml-10 fixed"
                />
    </div>
  )
}
