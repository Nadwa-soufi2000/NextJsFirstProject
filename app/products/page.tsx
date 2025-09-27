import { ProductsImages } from '../ProductImages'
import Link from 'next/link'

 type ItemType = {
    img : string,
    category: string,
    id : number
 }
  
 type Props = {
   searchParams : Promise<{category: "default" | "makeup" | "technologies" | "food"}>
 }
 

export default async function Products({searchParams} : Props ) {

      const { category } = await searchParams
      const TotalProducts = ProductsImages.map((item : ItemType , key) => {
         return (
            !category ?
             <Link key={key} href={`/products/${item.id}`} className='hover:scale-[1.04] duration-500  flex items-start justify-center w-[400px] h-[320px] bg-teal-200 rounded-[10px] shadow-xl'>
                <img src={item.img} className='w-[400px] h-[320px] rounded-[10px]'/>
            </Link>
            :
            item.category === category ?
            <Link key={key} href={`/products/${item.id}`} className='hover:scale-[1.04] duration-500  flex items-start justify-center w-[400px] h-[320px] bg-teal-200 rounded-[10px] shadow-xl'>
                <img src={item.img} className='w-[400px] h-[320px] rounded-[10px]'/>
            </Link>
            :
            null
         )
    })

  return (
    <div className='flex flex-col gap-[50px] justify-center items-center mt-[60px] mb-[60px]'>
        <h1 className='text-[33px] text-red-500 font-medium'>Total Products</h1>
         <div className='flex justify-center items-center gap-[30px]'>
            <Link href='/products' className='text-[#FFfFFF] text-[23px] flex justify-center items-center bg-red-500 w-[230px] h-[60px] rounded-[15px] shadow-2xl'>All Products</Link>
            <Link href='/products?category=makeup' className='text-[#FFfFFF] text-[23px] flex justify-center items-center bg-red-500 w-[230px] h-[60px] rounded-[15px] shadow-2xl'>Makeup</Link>
            <Link href='/products?category=technologies' className='text-[#FFfFFF] text-[23px] flex justify-center items-center bg-red-500 w-[230px] h-[60px] rounded-[15px] shadow-2xl'>Technologies</Link>
            <Link href='/products?category=food' className='text-[#FFfFFF] text-[23px] flex justify-center items-center bg-red-500 w-[230px] h-[60px] rounded-[15px] shadow-2xl'>Food</Link>
         </div>
         <div className='flex flex-wrap justify-center items-center w-[97%] gap-[30px]'>
         {TotalProducts}
        </div>
    </div>
  )
}
