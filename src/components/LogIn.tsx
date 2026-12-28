import React from "react";
import Dashboard from "../pages/Dashboard";
interface LoginProps {
  onSwitch: () => void;
}
const LogIn: React.FC<LoginProps> = ({ onSwitch }) => {
  return (
    <div>
      <form
        className="grid grid-cols-1 gap-2 mx-4  py-4  h-4/10  border rounded-2xl "
        action=""
      >
        <div className="mb-3">Sign into your Page</div>
        <input
          type="text"
          className="border-2 h-4/10 mx-10 relative p-5 rounded-2xl invalid:text-red-500 invalid:border-red-500"
          placeholder="Email"
        />
        <input
          type="password"
          className="border-2 mx-10 h-4/10 invalid:border-red-500  p-5 rounded-2xl"
          placeholder="Password"
        />
        <button>
          <span
            className="border rounded-2xl mb-2 px-3 py-1 hover:text-green-300"
            onClick={<Dashboard />}
          >
            Sign In
          </span>
        </button>
      </form>
      <div className="mt-3">
        Don't have an account?{" "}
        <span
          className="hover:cursor-pointer hover:text-blue-500"
          onClick={onSwitch}
        >
          Sign Up
        </span>
      </div>
    </div>
  );
};

export default LogIn;
