"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import Orders from "./@orders/page";
import Custmores from "./@custmores/page";

export default function layoutDashboard({children,orders,custmores}: Readonly<{ 
    children: React.ReactNode,
    orders: React.ReactNode,
    custmores: React.ReactNode
   }>) {
    
  const pathname = usePathname()
  console.log(pathname)
  
  return (
    <div className="flex justify-center items-start w-full min-h-screen">
        <div className="w-[360px] min-h-screen bg-stone-600 flex flex-col gap-[40px] justify-start items-start p-[30px] ">
            <Link href='/dashboard' className={`${pathname === '/dashboard' ? 'bg-stone-800' : 'bg-none'} text-[20px] duration-500 text-white hover:bg-stone-400 w-[230px] h-[60px] rounded-[15px] flex items-center justify-start pl-[15px]`}>Home</Link>
            <Link href='/dashboard/users' className={`${pathname === '/dashboard/users' ? 'bg-stone-800' : 'bg-none'} text-[20px] duration-500 text-white hover:bg-stone-400 w-[230px] h-[60px] rounded-[15px] flex items-center justify-start pl-[15px]`}>Users</Link>
            <Link href='/dashboard/categories' className={`${pathname === '/dashboard/categories' ? 'bg-stone-800' : 'bg-none'} text-[20px] duration-500 text-white hover:bg-stone-400 w-[230px] h-[60px] rounded-[15px] flex items-center justify-start pl-[15px]`}>Categories</Link>
        </div>
        <div className="w-[80%] min-h-screen rounded-[15px] bg-stone-300 p-[40px] shadow-2xl">
            <h1 className="text-[40px] text-red-500">Products Dashboard</h1>
           { pathname === '/dashboard' ?
            <div className="flex flex-col justify-center items-center gap-[30px]">
                <Orders/>
                <Custmores/>
            </div>
            :
            children
           }
        </div>
    </div>
  )
}
