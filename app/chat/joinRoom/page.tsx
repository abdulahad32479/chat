"use client"

import ChatMainNav from '@/src/components/chatMainNav'
import React, { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

// Import your components
import PublicComponent from '@/src/components/publicComponent'
import PrivateComponent from '@/src/components/privateComponent'

const Page = () => {
  const [activeTab, setActiveTab] = useState('public')
  const [searchValue, setSearchValue] = useState('')

  return (
    <div className="container mx-auto p-4 text-white">
      {/* Navbar */}
      <div className="mb-6">
        <ChatMainNav />
      </div>

      {/* Buttons inside bordered container + Search */}
      <div className="flex justify-between items-center mb-6 gap-4 flex-wrap">
        {/* Button Group */}
        <div className="flex border border-white/30 rounded-full overflow-hidden">
          <button
            onClick={() => setActiveTab('public')}
            className={`px-6 py-3 rounded-full font-medium text-lg transition ${
              activeTab === 'public'
                ? 'bg-gradient-to-r from-[#4F46E5] to-[#3730EA] text-white'
                : 'bg-transparent text-white hover:bg-white/10'
            }`}
          >
            Public
          </button>

          <button
            onClick={() => setActiveTab('private')}
            className={`px-6 py-3 rounded-full font-medium text-lg transition ${
              activeTab === 'private'
                ? 'bg-gradient-to-r from-[#4F46E5] to-[#3730EA] text-white'
                : 'bg-transparent text-white hover:bg-white/10'
            }`}
          >
            Private
          </button>
        </div>

        {/* Search Bar with Icon */}
        <div className="flex-1 max-w-[345px] relative">
          <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50" />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            className="w-full pl-12 p-3 rounded-full bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>
      </div>

      {/* Conditional Components */}
      <div>
        {activeTab === 'public' && <PublicComponent />}
        {activeTab === 'private' && <PrivateComponent />}
      </div>
    </div>
  )
}

export default Page
