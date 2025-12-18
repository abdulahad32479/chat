import React from 'react'
import Image from 'next/image'
import { FiPlus } from 'react-icons/fi'

import cartIcon from '@assets/carticon.png'
import profile from '@assets/profile.png'
import logo from '@assets/logo.png'

const ChatMainNav = () => {
  return (
    <nav className="container mx-auto flex items-center justify-between py-4 border-b border-[#EAF0FF]">
      {/* Logo */}
      <div className="flex items-center">
        <Image
          src={logo}
          alt="Logo"
          width={140}
          height={40}
          className="object-contain"
          priority
        />
      </div>

      {/* Right Side Actions */}
      <div className="flex items-center gap-8">
        {/* Group 1: Create / Join */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-white rounded-full bg-[#3730EA] px-6 h-[44px] font-medium hover:bg-[#2f29d8] transition">
            <FiPlus size={18} />
            Create Chatroom
          </button>

          <button className="flex items-center justify-center rounded-full text-[#EAF0FF] px-8 h-[44px] border border-[#EAF0FF] hover:bg-white hover:text-black transition">
            Join
          </button>
        </div>

        {/* Divider + Group 2: Cart / Profile */}
        <div className="flex items-center gap-6 pl-6 border-l border-[#2A2F55]">
          <button className="hover:opacity-80 transition">
            <Image
              src={cartIcon}
              alt="Cart"
              // width={24}
              // height={24}
            />
          </button>

          <button className="hover:opacity-80 transition">
            <Image
              src={profile}
              alt="Profile"
              // width={32}
              // height={32}
              className="rounded-full"
            />
          </button>
        </div>
      </div>
    </nav>
  )
}

export default ChatMainNav
