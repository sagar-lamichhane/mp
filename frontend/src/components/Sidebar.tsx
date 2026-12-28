import { Link } from "react-router-dom"

const Sidebar = () => {
  return (
    <>
      <div className="grid grid-rows-1">
       <Link to="/Home">Home</Link>
       <Link to="/Dashboard">Dashboard</Link>
    </div>
    </>
  )
}
export default Sidebar
