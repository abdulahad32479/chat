"use client"

import React, { useState } from "react"
import Image from "next/image"

/**
 * 15 Avatars from public/assets
 * Make sure you have avatar1.png to avatar15.png in public/assets folder
 */
const avatars = Array.from({ length: 15 }, (_, i) => `/assets/avatar${i + 1}.png`)

const AvatarSelector = () => {
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0])
  const [showUpload, setShowUpload] = useState(false)
  const [uploadedImage, setUploadedImage] = useState(null)

  const handleUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const url = URL.createObjectURL(file)
    setUploadedImage(url)
    setSelectedAvatar(null) // Uploaded image replaces top display
    setShowUpload(false)
  }

  return (
    <div className="w-full max-w-[520px] mx-auto text-white">
      {/* Selected Avatar Display */}
      <div className="flex items-center justify-center gap-6 mb-6">
        <div className="w-[110px] h-[110px] rounded-full ring-4 ring-[#4F46E5] overflow-hidden">
          {uploadedImage ? (
            <img
              src={uploadedImage}
              alt="Uploaded avatar"
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={selectedAvatar}
              alt="Selected avatar"
              width={110}
              height={110}
              className="object-cover"
              priority
            />
          )}
        </div>

        {/* Upload Button */}
        <button
          onClick={() => setShowUpload(true)}
          className="w-[90px] h-[90px] rounded-full bg-white/10 border border-white/20 flex items-center justify-center hover:scale-105 transition text-4xl font-bold"
          aria-label="Upload new avatar"
        >
          +
        </button>
      </div>

      <hr className="border-white/20 mb-6" />

      {/* Avatar Grid */}
      {!showUpload && (
        <div className="grid grid-cols-5 grid-rows-3 gap-4 mb-6">
          {avatars.map((avatar, index) => (
            <button
              key={index}
              onClick={() => {
                setSelectedAvatar(avatar)
                setUploadedImage(null) // Remove uploaded image when selecting from grid
              }}
              className="rounded-full p-0 overflow-hidden hover:ring-2 hover:ring-white/30 transition"
              aria-label={`Select avatar ${index + 1}`}
            >
              <Image
                src={avatar}
                alt={`avatar ${index + 1}`}
                width={70}
                height={70}
                className="rounded-full object-cover w-full h-full"
                style={{ width: "100%", height: "100%" }}
              />
            </button>
          ))}
        </div>
      )}

      {/* Upload Section */}
      {showUpload && (
        <div className="bg-white rounded-[24px] p-10 text-center text-black">
          <p className="mb-6 text-[#6B7CFF] font-medium">Upload Image</p>

          <label className="inline-block cursor-pointer">
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleUpload}
            />
            <span className="px-8 py-3 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#3730EA] text-white shadow-[inset_0_1px_2px_#FFFFFF40]">
              Upload
            </span>
          </label>
        </div>
      )}
    </div>
  )
}

export default AvatarSelector
