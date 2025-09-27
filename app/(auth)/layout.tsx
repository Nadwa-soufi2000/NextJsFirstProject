"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react'

export default function layout({children,}: Readonly<{ children: React.ReactNode;}>) {
    const navLinks = [
        {nameLink : 'login' , href: '/login'},
        {nameLink : 'register' , href: '/register'},
        {nameLink : 'forget' , href: '/forgetPassword'}
    ]
    const pathname = usePathname()
  return (
    <>
       <nav className='flex justify-center items-center gap-[20px]'>
          {
            navLinks.map(item => {
                const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== "/")
                return(
                    <Link className= {`text-[24px] ${isActive ? 'text-green-500' : 'text-red-500'}`} href={item.href}>{item.nameLink}</Link>
                )
            })
          }
       </nav>
       <div>{children}</div>
    </>
  )
}
