import ChatMainNav from '@/src/components/chatMainNav'
import CreateRoomCard from '@/src/components/createRoomCard';
import AvatarSelector from '@/src/components/avatarSelector';
import React from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";


const page = () => {
  return (
    <div className=' container'>
        <div className=' py-[20px]'>
            <ChatMainNav />
        </div>
        <div className='flex justify-between'>
          <CreateRoomCard />
          <AvatarSelector/>
         
     


</div>

</div>





  )
}

export default page
