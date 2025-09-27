import LineChart from '@/app/components/LineChart'
import Link from 'next/link'
import React from 'react'

export default function Orders() {
  return (
    <div className='w-[600px] p-[30px] bg-white rounded-[10px] shadow-2xl flex flex-col justify-center items-center'>
        <h1 className='text-[30px] text-red-500'>Orders</h1>
        <LineChart/>
    </div>
  )
}
