import { Link } from "react-router-dom"
import Navbar from "../components/Navbar"


const Dashboard = () => {
  return (
    <>
    <div className='text-amber-300'>
      this is the Dashboard show this

      <nav>
        <Link to="/">Landing Page</Link>
        </nav> 
    </div>
    
    </>
  )
}

export default Dashboard
