import React from 'react'

const Navbar = () => {
  return ( 
    <div className="flex w-full h-10 bg-green-300 items-center">
      <div className=" relative left-2 text-white">
        Logo
      </div>
      <div className="absolute text-white right-10">
          <span className="mr-4">
          About 
          </span>
          <span>
          Login  
          </span> 
      </div>
    </div>
  )
}

export default Navbar
