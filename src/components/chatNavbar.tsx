import React from 'react'
import Image from 'next/image'
import { FaArrowUpLong } from "react-icons/fa6";
import logo from "@assets/logo.png"
const ChatNavbar = () => {
  return (
    <div className=' flex justify-between container'>
        <div>
            <Image
            src={logo}
            alt='logo'


            />
        </div>
        <div>
                   <button className="hidden lg:flex items-center gap-2 bg-white rounded-full p-[5px]">
          <span className="bg-[#3730EA] h-[42px] w-[42px] flex justify-center items-center rounded-full text-white">
            <FaArrowUpLong className="rotate-[45deg]" />
          </span>
          <span className="text-[#0A0910] text-[16px]">
            Connect Wallet
          </span>
        </button>


        </div>
      
    </div>
  )
}

export default ChatNavbar
