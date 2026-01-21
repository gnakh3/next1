import Link from 'next/link'
import FAQ from './faq/page';

const page = () => {
  return (
    <div className='h-screen bg-linear-to-t from-[#6463E7] to-[#B068E9] flex items-center justify-center'>
      <div className='rounded-3xl w-110 flex flex-col items-center gap-8 px-12 py-14 bg-white shadow-[0_25px_60px_rgba(0,0,0,0.15)]'>
        <h1 className='text-[26px] text-gray-900 font-extrabold tracking-tight'>
          Discover our company
        </h1>
        <p className='text-center text-gray-500 text-sm max-w-[260px]'>
          Find answers to common questions and learn how we work.
        </p>
        <Link href="/faq" className='cursor-pointer h-11 w-36 flex items-center justify-center bg-linear-to-r from-emerald-500 to-green-600  hover:from-emerald-400 hover:to-green-500 transition-all duration-300 text-white font-semibold rounded-full shadow-md hover:shadow-lg'>
        Go to FAQ
        </Link>
      </div>
    </div>
  )
}

export default page
