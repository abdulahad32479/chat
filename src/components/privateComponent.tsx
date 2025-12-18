"use client"

import React from 'react'
import Image from 'next/image'
import profile from "@assets/avatar1.png" // Use different avatars if needed

// Create 10 public card data
const publicCardData = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: `Public User ${i + 1}`,
  members: `${Math.floor(Math.random() * 20) + 1}/20 Members`,
  avatar: profile, // Replace with different avatars if available
}))

const PublicComponent = () => {
  return (
    <div className="container mx-auto py-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
        {publicCardData.map((card) => (
          <div
            key={card.id}
            className="w-full max-w-[270px] bg-[#FFFFFF0D] border border-white/20 rounded-2xl flex flex-col items-center p-4 gap-3 text-center"
          >
            <div className="w-[100px] h-[100px] rounded-full overflow-hidden mx-auto">
              <Image
                src={card.avatar}
                alt={card.name}
                width={100}
                height={100}
                className="object-cover w-full h-full"
              />
            </div>
            <h2 className="text-white text-[16px] font-medium">{card.name}</h2>
            <span className="text-white/50 text-sm">{card.members}</span>
            <button className="mt-2 w-full py-2 rounded-full bg-gradient-to-r from-[#4F46E5] to-[#3730EA] text-white font-medium shadow-[inset_0_1px_2px_#FFFFFF40] hover:opacity-90 transition">
              Join
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default PublicComponent
