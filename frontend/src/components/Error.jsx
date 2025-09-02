import React from 'react'
import { Home, ArrowLeft } from 'lucide-react';
import Errorimg from '../assets/error.png'

const Error = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          
          <div className="text-center lg:text-left space-y-6">
            <div className="space-y-3">
              <h1 className="text-9xl font-bold text-gray-800">404</h1>
              <h2 className="text-3xl font-bold text-gray-700">Page Not Found</h2>
              <p className="text-xl text-gray-600">
                The parking spot you're looking for doesn't exist.
              </p>
            </div>

            <div className="flex gap-4 justify-center lg:justify-start">
              <a
                href="/"
                className="inline-flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
              >
                <Home size={20} />
                Go Home
              </a>
              
              <button
                onClick={() => history.back()}
                className="inline-flex items-center gap-2 bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                <ArrowLeft size={20} />
                Go Back
              </button>
            </div>
          </div>

          
          <div className="flex justify-center">
            <div className="w-[500px] h-auto  rounded-3xl flex items-center justify-center">
              <img src={Errorimg} alt="error" />
            </div>
          </div>
        </div>

        
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-gray-800">
            Just<span className="text-green-500">Park</span>.lk
          </h3>
        </div>
      </div>
    </div>
  )
}

export default Error
