'use client'

import React, { useState } from 'react'
import { MdKeyboardBackspace } from "react-icons/md"
import { GoImage } from "react-icons/go"
import Image, { StaticImageData } from 'next/image'

import avator0 from "@assets/avatar0.png"
import avator1 from "@assets/avatar1.png"
import avator2 from "@assets/avatar2.png"
import avator3 from "@assets/avatar3.png"
import avator4 from "@assets/avatar4.png"
import avator5 from "@assets/avatar5.png"
import avator6 from "@assets/avatar6.png"
import avator7 from "@assets/avatar7.png"
import avator8 from "@assets/avatar8.png"
import avator9 from "@assets/avatar9.png"
import avator11 from "@assets/avatar11.png"
import avator12 from "@assets/avatar12.png"
import avator13 from "@assets/avatar13.png"
import avator14 from "@assets/avatar14.png"
import avator15 from "@assets/avatar14.png"

import UploadAvatar from '../uploadAvatar'

const avatars: StaticImageData[] = [
  avator0, avator1, avator2, avator3, avator4, avator5,
  avator6, avator7, avator8, avator9, avator11, avator12,
  avator13, avator14, avator15
]

const ProfileSetup = () => {
  const [selectedAvatar, setSelectedAvatar] = useState<StaticImageData>(avator0)
  const [showUpload, setShowUpload] = useState(false)

  return (
    <div className="p-[20px] max-w-[514px] h-[610px] rounded-2xl bg-[#FFFFFF1A] border border-white/30 w-full mx-auto flex flex-col backdrop-blur-md">

      {/* Header */}
      <div className='flex justify-between items-center'>
        <MdKeyboardBackspace className="text-white text-[20px] cursor-pointer" />
        <span className='text-white font-medium'>Profile Setup</span>
        <button className='text-white'>Skip</button>
      </div>

      {/* Selected Avatar Section */}
      <div className='py-[50px] mx-auto flex justify-center items-center gap-6'>
        <div>
          <Image
            src={selectedAvatar}
            alt='avatar'
            width={80}
            height={80}
            className="rounded-full"
          />
          <span className='text-white block text-center mt-2'>Avatar</span>
        </div>

        {/* Upload button */}
        <div
          className='flex justify-center items-center bg-[#0A09101A] w-[50px] h-[50px] rounded-full cursor-pointer'
          onClick={() => setShowUpload(true)}
        >
          <GoImage className='text-white text-[24px]' />
        </div>
      </div>

      {/* Avatar gallery OR Upload component */}
      {showUpload ? (
        <UploadAvatar
          avatars={avatars}
          onSelect={(avatar: StaticImageData) => {
            setSelectedAvatar(avatar)
            setShowUpload(false)
          }}
          onCancel={() => setShowUpload(false)}
        />
      ) : (
        <div className="max-w-[350px] mx-auto flex flex-wrap gap-3 justify-center mt-4 overflow-y-auto">
          {avatars.map((avatar, index) => (
            <div
              key={index}
              className={`w-[60px] h-[60px] rounded-full overflow-hidden cursor-pointer border-2 ${selectedAvatar === avatar ? 'border-white' : 'border-transparent'}`}
              onClick={() => setSelectedAvatar(avatar)}
            >
              <Image
                src={avatar}
                alt={`avatar-${index}`}
                width={60}
                height={60}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* Let's Start button */}
      <div className='mt-auto flex justify-center'>
        <button className='w-[448px] h-[52px] rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold transition'>
          Let's Start
        </button>
      </div>

    </div>
  )
}

export default ProfileSetup
