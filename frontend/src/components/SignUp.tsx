import React, { useState } from "react";
import {Link, useNavigate} from "react-router-dom"

interface SignupProps {
  onSwitch: () => void;
}

const SignUp: React.FC<SignupProps> = ({ onSwitch }) => {

  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email,setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confPassword,setConfPassword] = useState("")

  const handleSignUp = () => {

      navigate("/dashboard");
  
  }

  return (
    <div>
      <div>
        <form
          className="grid grid-cols-1 gap-2 mx-4  py-4  h-4/10  border rounded-2xl "
          action=""
          onSubmit={handleSignUp}
        >
          <div className="mb-2">Create an Account</div>
          <input
            type="text"
            placeholder="Name"
            id="name"
            onChange={(e) => setName(e.target.value)}
            className="border-2 h-4/10 mx-10 relative p-5 rounded-2xl"
          />
          <input
            type="text"
            id="uemail"
            onChange={(e) => setEmail(e.target.value)}
            className="border-2 h-4/10 mx-10 relative p-5 rounded-2xl invalid:text-red-500 invalid:border-red-500"
            placeholder="Email"
          />
          <input
            type="password"
            id="upassword"
            onChange={(e) => setPassword(e.target.value)}
            className="border-2 mx-10 h-4/10 p-5 rounded-2xl"
            placeholder="Password"
          />
          <input
            type="password"
            id="upassword"
            onChange={(e) =>setConfPassword(e.target.value)}
            className="border-2 mx-10 h-4/10 p-5 rounded-2xl"
            placeholder="Password"
          />
          {confPassword && (
          <p className="text-red-800 mb-5">
            { password === confPassword
              ? "Password Match"
              : "Password dont match"
            }
          </p>)
          }

          <button 
          type="submit"
          className="border rounded-2xl mb-2 mx-30 px-3 py-1 hover:text-green-300">
              Sign Up
          </button>
        </form>
        <div className="mt-5">
          Have an account?
          <span
            onClick={onSwitch}
            className="hover:cursor-pointer ml-2 hover:text-blue-500"
          >
            Log In
          </span>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
