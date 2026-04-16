import { NavLink } from 'react-router-dom'

import { BsList } from 'react-icons/bs'
import { RiHome2Line } from 'react-icons/ri'
import { IoTimeOutline } from 'react-icons/io5'
import { ChartLine } from 'lucide-react'

const Navbar = () => {
  const activeLink = ({ isActive }) =>
    `flex items-center gap-1 px-4 py-2 rounded-[5px] transition-all ${
      isActive
        ? ' bg-green-700 text-white shadow-md font-semibold'
        : 'text-gray-600 hover:bg-gray-100'
    }`

  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-sm sticky top-0 z-50">
      <h2 className="text-4xl  text-green-700 font-black ">KeenKeeper</h2>
      <div>
        <BsList className="text-2xl  md:hidden" />
      </div>
      <div className="md:flex hidden gap-6">
        <NavLink to="/" className={activeLink}>
          <RiHome2Line /> <span>Home</span>
        </NavLink>
        <NavLink to="/timeline" className={activeLink}>
          <IoTimeOutline /> <span>Timeline</span>
        </NavLink>
        <NavLink to="/stats" className={activeLink}>
          <ChartLine /> <span>Stats</span>
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
