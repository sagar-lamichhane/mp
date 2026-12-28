import { useState } from 'react'
import Navbar from '../components/Navbar'
import SignUp from '../components/SignUp'
import LogIn from '../components/LogIn'

const Home = () => {
    const [showLogin,setShowLogin] = useState<boolean>(true)
  return (
    <div>
      <Navbar/>
      <div className="flex flex-nowrap">
            <div className='h-screen bg-amber-200 text-red-500 w-full max-w-1/2 items-center justify-center lg:block hidden'>
                    This is my Project for the intership
            </div>
            <div className='h-screen flex items-center justify-center lg:max-w-1/2 w-full'>
                    {
                      showLogin ? (
                        <LogIn onSwitch={()=> setShowLogin(false)} />
                      )
                      :
                      (<SignUp onSwitch={()=> setShowLogin(true)}  />)
                    }
            </div>
      </div>
    </div>
  )
}

export default Home
