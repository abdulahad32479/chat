'use client'

import React, { useState } from 'react'
import Image from 'next/image'

import logo from "@assets/logo.png"
import logbg from "@assets/logbg.png"

import { MdKeyboardBackspace } from "react-icons/md"
import { FaUserAlt } from "react-icons/fa"
import { RiLockPasswordFill } from "react-icons/ri"
import { PiEye, PiEyeSlash } from "react-icons/pi"

import PasswordModal from '@/src/components/modals/passwordModal'

const Page = () => {
  const [showModal, setShowModal] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <>
      {/* LOGIN PAGE */}
      <div className="min-h-screen bg-LoginBg bg-no-repeat bg-cover">
        <div className="container mx-auto">

          {/* Logo */}
          <div className="py-[20px]">
            <Image src={logo} alt="logo" priority />
          </div>

          {/* Card */}
          <div className="p-[20px] max-w-[514px] h-[610px] rounded-2xl bg-[#FFFFFF1A] border border-white/30 w-full mx-auto flex flex-col backdrop-blur-md">

            {/* TOP SECTION */}
            <div>
              <MdKeyboardBackspace className="text-white text-[20px] cursor-pointer" />

              <div className="mt-4">
                <h2 className="text-center text-white text-[24px] font-spaceGrotesk">
                  Login
                </h2>
                <p className="text-center text-[#EAF0FF] text-sm">
                  Enter your credentials to access your account
                </p>
              </div>

              {/* Username */}
              <div className="max-w-[448px] mt-[50px] mx-auto rounded-full w-full p-[12px] border border-[#FFFFFF1A] bg-[#FFFFFF0D]">
                <div className="flex items-center gap-[8px]">
                  <FaUserAlt className="text-[#EAF0FF]" />
                  <input
                    type="text"
                    placeholder="Username"
                    className="bg-transparent outline-none text-[#EAF0FF] placeholder-[#EAF0FF] w-full"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="max-w-[448px] mt-[20px] mx-auto rounded-full w-full p-[12px] border border-[#FFFFFF1A] bg-[#FFFFFF0D]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-[8px] w-full">
                    <RiLockPasswordFill className="text-[#EAF0FF]" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="bg-transparent outline-none text-[#EAF0FF] placeholder-[#EAF0FF] w-full"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(prev => !prev)}
                    className="text-[#EAF0FF] cursor-pointer"
                    aria-label="Toggle password visibility"
                  >
                    {showPassword ? <PiEye /> : <PiEyeSlash />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <span
                onClick={() => setShowModal(true)}
                className="block text-end text-[#EAF0FF] mt-2 max-w-[448px] mx-auto text-sm cursor-pointer hover:underline"
              >
                Forgot Password?
              </span>
            </div>

            {/* LOGIN BUTTON */}
            <div className="mt-auto flex justify-center">
              <button
                className="w-[448px] h-[52px] rounded-full text-white font-medium bg-center bg-cover hover:opacity-90 transition"
                style={{ backgroundImage: `url(${logbg.src})` }}
              >
                Log In
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showModal && (
        <PasswordModal onClose={() => setShowModal(false)} />
      )}
    </>
  )
}

export default Page
