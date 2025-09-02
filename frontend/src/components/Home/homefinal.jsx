import React from 'react'
import Iphone from '../../assets/iPhone.png'
import Polygon from '../../assets/polygon.png'

const homefinal = () => {
  return (
    <div className='flex flex-row w-full h-screen'>
      
      <div className='flex flex-col w-1/2 h-auto p-28 gap-10'>
        <h1 className='text-4xl mx-axto font-bold font-poppins text-[#33A21F]'>Download Our App</h1>

        <p className='font-semibold'>Dorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, 
            risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, 
            sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. 
            Praesent auctor purus luctus enim egestas, ac scelerisque ante 
        </p>

      </div>

      <div className='flex flex-col w-1/2 h-auto'>

        <div className='z-0 relative'>
            <img src={Polygon} alt="polygon" />
        </div>

        <div className='z-10 absolute mt-16 mr-6 w-auto h-[512px]'>
            <img src={Iphone} alt="Iphone" />
        </div>

      </div>

    </div>
  )
}

export default homefinal
