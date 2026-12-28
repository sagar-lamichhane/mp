import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import { BrowserRouter,Route,Routes, useLocation} from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Hero from './pages/Hero'

const Location = () => {
  const location = useLocation();
  const showNavigation = location.pathname !== '/'

  return (
    <div>
      {showNavigation && <Navbar />}
      <div className='flex'>
        {showNavigation && <Sidebar />}
        <div className='flex-1'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/dashboard' element={<Dashboard />} />
        <Route path='/Home' element={<Hero />} />
      </Routes>
      </div>
      </div>
    </div>
  )
}

const App=() => {
  return (
    <BrowserRouter>
    <Location />
    </BrowserRouter>
  )
}

export default App
