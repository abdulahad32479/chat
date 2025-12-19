'use client'

import React from 'react'
import Image from 'next/image'
import lockKey from "@assets/LockKey.png"
import btnbg from "@assets/login-bg.png"

type PasswordModalProps = {
  onClose?: () => void
}

const PasswordModal = ({ onClose }: PasswordModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">

      {/* Modal Card */}
      <div className="max-w-[614px] w-full rounded-2xl bg-[#FFFFFF1A] border border-white/20 p-[60px]">

        {/* Content */}
        <div className="max-w-[400px] mx-auto text-center">

          <Image
            src={lockKey}
            alt="lock"
            className="mx-auto mb-6"
          />

          <h2 className="text-white text-[24px] font-spaceGrotesk mb-2">
            Forgot Password
          </h2>

          <p className="text-[#EAF0FF] text-[16px] leading-relaxed">
            For reset your password please send us a message on telegram
            <br />
            <span className="font-medium">@userabc</span>
          </p>
        </div>

        {/* Buttons */}
        <div className="max-w-[429px] mx-auto mt-10 flex gap-4">

          {/* Cancel Button */}
          <button
            onClick={onClose}
            className="w-full h-[50px] rounded-full border border-[#EAF0FF] text-[#EAF0FF] hover:bg-white hover:text-black transition"
          >
            Cancel
          </button>

          {/* Telegram Button */}
          <button
            className="w-full h-[50px] rounded-full text-white font-medium bg-center bg-cover hover:opacity-90 transition"
            style={{ backgroundImage: `url(${btnbg.src})` }}
            onClick={() => window.open('https://t.me/userabc', '_blank')}
          >
            Go to Telegram
          </button>

        </div>
      </div>
    </div>
  )
}

export default PasswordModal
