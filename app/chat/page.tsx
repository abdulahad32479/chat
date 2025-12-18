"use client"

import ChatNavbar from '@/src/components/chatNavbar'
import React from 'react'
import { FiPlus } from 'react-icons/fi'
import Image from 'next/image'
import Link from 'next/link'
import chatlogo from '@assets/chatlogo.png'

const Page = () => {
  return (
    <div className="min-h-screen bg-ChatBg bg-no-repeat bg-cover">
      <div className="container mx-auto">
        <div className="py-[30px]">
          <ChatNavbar />
        </div>

        <div className="max-w-[864px] w-full mx-auto">
          <h2 className="font-spaceGrotesk text-[#EAF0FF] text-[54px] text-center">
            Public and Private chat room for everyone
          </h2>

          <p className="text-center font-spaceGrotesk text-[#9AA4C7] mt-4">
            Mutate.tools is a decentralized messaging network built on moving-target
            defense. Your identity, encryption keys, and network routes continuously
            mutate — eliminating static metadata and making surveillance mathematically
            ineffective.
          </p>

          {/* Buttons */}
          <div className="max-w-[500px] w-full mx-auto mt-10 flex justify-center gap-6">
            <Link href="/chat/createChat">
              <button className="flex items-center gap-2 text-white rounded-full bg-[#3730EA] px-6 h-[50px] font-medium hover:bg-[#2f29d8] transition">
                <FiPlus size={18} />
                Create Chatroom
              </button>
            </Link>

            <Link href="/chat/joinRoom">
              <button className="flex items-center justify-center rounded-full text-[#EAF0FF] px-10 h-[50px] border border-[#EAF0FF] hover:bg-white hover:text-black transition">
                Join
              </button>
            </Link>
          </div>

          {/* Centered Chat Logo */}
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
