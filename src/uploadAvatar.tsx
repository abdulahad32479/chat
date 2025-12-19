'use client'

import React from 'react'
import Image, { StaticImageData } from 'next/image'

interface UploadAvatarProps {
  avatars: StaticImageData[]
  onSelect: (avatar: StaticImageData) => void
  onCancel: () => void
}

const UploadAvatar: React.FC<UploadAvatarProps> = ({ avatars, onSelect, onCancel }) => {
  return (
    <div className='max-w-[350px] mx-auto flex flex-wrap gap-3 justify-center mt-4'>
      {avatars.map((avatar, index) => (
        <div
          key={index}
          className='w-[60px] h-[60px] rounded-full overflow-hidden cursor-pointer border-2 border-transparent hover:border-white'
          onClick={() => onSelect(avatar)}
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
      <button
        className='mt-4 w-full py-2 bg-gray-700 text-white rounded'
        onClick={onCancel}
      >
        Cancel
      </button>
    </div>
  )
}

export default UploadAvatar
