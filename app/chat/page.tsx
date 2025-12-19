"use client"

import React from "react"
import Link from "next/link"
import Image from "next/image"
import { FiPlus } from "react-icons/fi"

import ChatNavbar from "@/src/components/chatNavbar"
import chatlogo from "@assets/chatlogo.png"
import btnbg from "@assets/loginbg.png"

const Page = () => {
  return (
    <div className="min-h-screen bg-ChatBg bg-no-repeat bg-cover">
      <div className="container mx-auto">
        
        {/* Navbar */}
        <div className="py-[30px]">
          <ChatNavbar />
        </div>

        <div className="max-w-[864px] w-full mx-auto">
          
          {/* Heading */}
          <h2 className="font-spaceGrotesk text-[#EAF0FF] text-[54px] text-center">
            Public and Private chat room for everyone
          </h2>

          {/* Description */}
          <p className="text-center font-spaceGrotesk text-[#9AA4C7] mt-4">
            Mutate.tools is a decentralized messaging network built on moving-target
            defense. Your identity, encryption keys, and network routes continuously
            mutate — eliminating static metadata and making surveillance mathematically
            ineffective.
          </p>

          {/* Buttons */}
          <div className="max-w-[340px] w-full mx-auto mt-10 flex gap-6">
            
            <Link href="/chat/logIn" className="w-full max-w-[160px]">
              <button
                className="flex items-center justify-center text-white rounded-full w-full h-[50px] font-medium transition bg-center bg-cover hover:opacity-90"
                style={{ backgroundImage: `url(${btnbg.src})` }}
              >
                Log In
              </button>
            </Link>

            <Link href="/chat/signUp" className="w-full max-w-[160px]">
              <button
                className="flex items-center justify-center rounded-full text-[#EAF0FF] w-full h-[50px] border border-[#EAF0FF] hover:bg-white hover:text-black transition"
              >
                Sign Up
              </button>
            </Link>

          </div>

          {/* Center Logo */}
          <div className="flex justify-center mt-16">
            <Image
              src={chatlogo}
              alt="Chat Logo"
              width={160}
              height={160}
              className="object-contain"
              priority
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default Page
