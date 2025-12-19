'use client'

import React, { useState } from 'react'
import Image from 'next/image'

import logo from "@assets/logo.png"
import logbg from "@assets/logbg.png"

import { MdKeyboardBackspace } from "react-icons/md"
import { FaUserAlt } from "react-icons/fa"
import { RiLockPasswordFill } from "react-icons/ri"
import { PiEye, PiEyeSlash } from "react-icons/pi"

import ProfileSetup from '@/src/components/profileSetup'

const Page = () => {
  const [step, setStep] = useState<'signup' | 'profile'>('signup')
  const [showCreatePassword, setShowCreatePassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  return (
    <div className="min-h-screen bg-LoginBg bg-no-repeat bg-cover">
      <div className="container mx-auto">

        {/* Logo */}
        <div className="py-[20px]">
          <Image src={logo} alt="logo" priority />
        </div>

        {/* STEP SWITCH */}
        {step === 'signup' ? (
          /* ================= SIGN UP ================= */
          <div className="p-[20px] max-w-[514px] h-[610px] rounded-2xl bg-[#FFFFFF1A] border border-white/30 w-full mx-auto flex flex-col backdrop-blur-md">

            <div>
              <MdKeyboardBackspace className="text-white text-[20px] cursor-pointer" />

              <div className="mt-4">
                <h2 className="text-center text-white text-[24px] font-spaceGrotesk">
                  Sign Up
                </h2>
                <p className="text-center text-[#EAF0FF] text-sm">
                  Create your account to continue
                </p>
              </div>

              {/* Username */}
              <div className="max-w-[448px] mt-[50px] mx-auto rounded-full p-[12px] bg-[#FFFFFF0D] border border-[#FFFFFF1A]">
                <div className="flex items-center gap-2">
                  <FaUserAlt className="text-[#EAF0FF]" />
                  <input
                    placeholder="Username"
                    className="bg-transparent outline-none text-[#EAF0FF] w-full"
                  />
                </div>
              </div>

              {/* Create Password */}
              <div className="max-w-[448px] mt-[20px] mx-auto rounded-full p-[12px] bg-[#FFFFFF0D] border border-[#FFFFFF1A]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 w-full">
                    <RiLockPasswordFill className="text-[#EAF0FF]" />
                    <input
                      type={showCreatePassword ? 'text' : 'password'}
                      placeholder="Create Password"
                      className="bg-transparent outline-none text-[#EAF0FF] w-full"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCreatePassword(p => !p)}
                    className="text-white"
                  >
                    {showCreatePassword ? <PiEye /> : <PiEyeSlash />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="max-w-[448px] mt-[20px] mx-auto rounded-full p-[12px] bg-[#FFFFFF0D] border border-[#FFFFFF1A]">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 w-full">
                    <RiLockPasswordFill className="text-[#EAF0FF]" />
                    <input
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm Password"
                      className="bg-transparent outline-none text-[#EAF0FF] w-full"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(p => !p)}
                    className="text-white"
                  >
                    {showConfirmPassword ? <PiEye /> : <PiEyeSlash />}
                  </button>
                </div>
              </div>
            </div>

            {/* SIGN UP BUTTON */}
            <div className="mt-auto flex justify-center">
              <button
                onClick={() => setStep('profile')}
                className="w-[448px] h-[52px] rounded-full text-white font-medium bg-center bg-cover"
                style={{ backgroundImage: `url(${logbg.src})` }}
              >
                Sign Up
              </button>
            </div>
          </div>
        ) : (
          /* ================= PROFILE SETUP ================= */
          <ProfileSetup />
        )}
      </div>
    </div>
  )
}

export default Page
