"use client"

import { useRouter } from "next/navigation"

export default function Button() {
    const router = useRouter()
    const handleRouter = () => { router.push('/') }


  return (
    <div className="pl-[20px]"><button onClick={handleRouter} className='text-[#FFfFFF] bg-black w-[230px] h-[60px] rounded-[15px] shadow-2xl'>Go to home page</button></div>
  )
}
