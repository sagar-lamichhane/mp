import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div>
      <Navbar/>
      <div className="flex flex-nowrap">
            <div className='h-screen bg-amber-200 w-full max-w-1/2 lg:block hidden'>
                    test 1
            </div>
            <div className='h-screen flex items-center justify-center lg:max-w-1/2 w-full'>
                    <form  className="grid grid-cols-1 gap-2 mx-4 py-4 grid-row-3 h-2/3 w-2xl border rounded-2xl " action="">
                            <input type="text"
                                   className='border-2 h-2/7 mx-2 pl-3 rounded-2xl'  
                                   placeholder='Email' />
                            <input type='password'
                                   className='border-2 h-2/7 mx-2 pl-3 rounded-2xl' 
                                   placeholder='Password'                          
                            />
                            <button>
                                <span className='border rounded-2xl px-1'>Signup</span>
                            </button>
                    </form>
            </div>
      </div>
    </div>
  )
}

export default Home
