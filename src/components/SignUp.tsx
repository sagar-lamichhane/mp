import React from 'react'
import LogIn from './LogIn'

interface SignupProps {
  onSwitch:()=> void;
}

const SignUp:React.FC<SignupProps> = ({onSwitch}) => {
  return (
    <div>
      <div>
        <form className="grid grid-cols-1 gap-2 mx-4  py-4  h-4/10  border rounded-2xl " action="">
          <div className='mb-2'>Create an Account</div>
          <input type="text"
            placeholder='Name'
            id='name'
            className='border-2 h-4/10 mx-10 relative p-5 rounded-2xl invalid:text-red-500 invalid:border-red-500'
          />
          <input type="text"
            id='uemail'
            className='border-2 h-4/10 mx-10 relative p-5 rounded-2xl invalid:text-red-500 invalid:border-red-500'
            placeholder='Email' />
          <input type='password'
            id='upassword'
            className='border-2 mx-10 h-4/10  p-5 rounded-2xl'
            placeholder='Password'
          />
          <input type='password'
            id='upassword'
            className='border-2 mx-10 h-4/10  p-5 rounded-2xl'
            placeholder='Password'
          />

          <button>
            <span className='border rounded-2xl mb-2 px-3 py-1 hover:text-green-300'>Sign Up</span>
          </button>
        </form>
        <div>
          Have an account? <span onClick={onSwitch} className='hover:cursor-pointer hover:text-blue-500'>Log In</span>
        </div>
      </div>
    </div>
  )
}

export default SignUp
