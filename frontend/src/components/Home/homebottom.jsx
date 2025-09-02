import React from 'react'
import Bottom1 from '../../assets/bottom1.png'
import Bottom2 from '../../assets/bottom2.png'
import Bottom3 from '../../assets/bottom3.png'

const homebottom = () => {
  return (
    <div className='w-full min-h-screen flex flex-col items-center mt-20 gap-6 px-4 sm:px-8'>
        <div>
        </div>
        <div className='text-center'>
            <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold font-poppins text-[#33A21F]'>
              Parking Make Easy
            </h1>
        </div>
        <div className='flex flex-col md:flex-row m-4 sm:m-10 gap-10 md:gap-20 text-sm sm:text-[13px]'>
          <div className='flex flex-col items-center text-center max-w-md'>
            <div>
              <img src={Bottom1} alt="1" className='w-40 sm:w-48 md:w-56' />
            </div>
            <h1 className='text-xl sm:text-2xl md:text-3xl font-semibold font-poppins text-[#33A21F] mt-4'>
              Easy to Find
            </h1>
            <p className='font-semibold mt-4 leading-relaxed'>
              Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie,
               dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, 
               ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti 
               sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, 
               ac scelerisque ante
            </p>
          </div>
          <div className='flex flex-col items-center text-center max-w-md'>
            <div>
              <img src={Bottom2} alt="2" className='w-40 sm:w-48 md:w-56' />
            </div>
            <h1 className='text-xl sm:text-2xl md:text-3xl font-semibold font-poppins text-[#33A21F] mt-4'>
              Easy to Pay
            </h1>
            <p className='font-semibold mt-4 leading-relaxed'>
              Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie,
               dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, 
               ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti 
               sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, 
               ac scelerisque ante
            </p>
          </div>
          <div className='flex flex-col items-center text-center max-w-md'>
            <div>
              <img src={Bottom3} alt="2" className='w-40 sm:w-48 md:w-56' />
            </div>
            <h1 className='text-xl sm:text-2xl md:text-3xl font-semibold font-poppins text-[#33A21F] mt-4'>
              Easy to Book
            </h1>
            <p className='font-semibold mt-4 leading-relaxed'>
              Dorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie,
               dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, 
               ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti 
               sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, 
               ac scelerisque ante
            </p>
          </div>
        </div>
    </div>
  )
}

export default homebottom
