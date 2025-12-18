import React from 'react'
import { FaArrowLeftLong } from 'react-icons/fa6'

const CreateRoomCard = () => {
  return (
    <div className="w-full max-w-[514px] rounded-[20px] border border-white/30 bg-white/10 backdrop-blur-md p-5">
      
      {/* Header */}
      <div className="relative border-b border-white/10 pb-4 mb-6">
        <FaArrowLeftLong className="absolute left-0 top-1 text-[#EAF0FF] cursor-pointer" />
        <h2 className="text-center text-[24px] font-medium text-white">
          Create Room
        </h2>
      </div>

      {/* Room Name */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Room Name"
          className="w-full rounded-full bg-transparent border border-white/20 px-4 py-3 text-[#EAF0FF] placeholder-white/40 outline-none focus:border-[#3730EA]"
        />
      </div>

      {/* Room Type */}
      <div className="flex flex-col gap-3 mb-6 text-[#EAF0FF]">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="radio" name="roomType" defaultChecked className="accent-[#3730EA]" />
          Private
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input type="radio" name="roomType" className="accent-[#3730EA]" />
          Public
        </label>
      </div>

      {/* Description */}
      <div className="mb-4">
        <textarea
          placeholder="Description"
          rows={4}
          className="w-full rounded-[16px] bg-transparent border border-white/20 px-4 py-3 text-[#EAF0FF] placeholder-white/40 outline-none resize-none focus:border-[#3730EA]"
        />
      </div>

      {/* Add Addresses */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Add Addresses"
          className="w-full rounded-full bg-transparent border border-white/20 px-4 py-3 text-[#EAF0FF] placeholder-white/40 outline-none focus:border-[#3730EA]"
        />
      </div>

      {/* Create Button */}
     <button className="
  w-full 
  rounded-full 
  bg-gradient-to-r from-[#4F46E5] to-[#3730EA]
  py-4 
  text-white 
  font-medium 
  text-lg
  shadow-[inset_0_1px_2px_#FFFFFF40]
  hover:opacity-90 
  transition
">
  Create
</button>

    </div>
  )
}

export default CreateRoomCard
