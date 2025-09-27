import React from 'react'
import { ProductsImages } from '@/app/ProductImages';
import Button from './Button';

type Props ={
    params : Promise<{productId : string}>
}
export default async function ProductNumber({params} : Props) {
    const { productId } = await params;


  return (
     <div className='flex justify-center items-center flex-col gap-[50px] min-h-screen'>
         <h1 className='text-[33px] text-red-500 font-medium'>Product Details page</h1>
         <div className='flex flex-col items-start justify-start hover:scale-[1.04] duration-500  gap-[15px] w-[450px] h-[560px] bg-gray-400 rounded-[15px] shadow-xl'>
            <img src={ProductsImages[Number(productId)].img} className='w-[100%] h-[300px] rounded-[10px]'/>
            <h1 className='text-[20px] text-white pl-[20px]'>Product Number {productId}</h1>
            <p className='text-[20px] text-white pl-[20px]'>Product Name Product{productId}</p>
            <p className='text-[20px] text-white pl-[20px]'>Product Description Product{productId}</p>
            <Button/>
          </div>
     </div>
  )
}
