import React from 'react'
import Navbar from '../navbar.jsx'
import Body from './homebody.jsx'
import Bottom from './homebottom.jsx'
import Final from './homefinal.jsx'

const home = () => {
  return (
    <div className='bg-white h-auto max-w-screen-6xl'>
        <Navbar/>
        <Body/>
        <Bottom/>
        <Final/>
    </div>
  )
}

export default home
