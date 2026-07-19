import React, { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Collections from './Pages/Collections'
import { ToastContainer, Zoom } from 'react-toastify'
import HomePage from './Pages/HomePage'
const App = () => {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'bg-white'
  })

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme])

  const onClickBtn = () => {
    setTheme(prev =>
      prev === 'bg-white' ? 'bg-black' : 'bg-white'
    )
  }

  return (
    
    <div className={`w-full min-h-screen ${theme}`}>
      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Zoom}
/>
      <div className={`sticky top-0 z-50 p-2 flex justify-between items-center ${theme==='bg-black'?'bg-neutral-900':'bg-gray-100'} mb-3`}>
        <div className="flex items-center gap-3">
          <button onClick={onClickBtn}
          className={`p-2 rounded-xl transition-all duration-300 cursor-pointer 
          ${theme === "bg-white" ? "hover:bg-gray-200"
          : "hover:bg-gray-700"}`}>
          {theme === "bg-white" ? (
          <Moon color="black" fill="black" strokeWidth={0.5} />
          ) : (
          <Sun color="white" />
          )}
          </button>
  <h1
    className={`md:text-xl font-medium md:font-bold 
    ${theme === "bg-white" ?
    "text-gray-800" : "text-white"}`}>Media Search</h1>
</div>
        <div className='flex gap-3'>
        <NavLink to="/collections"
        className={({ isActive }) =>
        `text-xs md:text-sm w-18 h-6 md:w-24 md:h-8 rounded flex items-center justify-center transition-all duration-300 active:scale-95 ${isActive ? "bg-blue-600 text-white"
        : 
        "bg-gray-300 hover:bg-gray-400"}`}>Collections</NavLink>
        <NavLink to="/"
        className={({ isActive }) =>
        `text-xs md:text-sm w-18 h-6 md:w-24 md:h-8 rounded flex items-center justify-center transition-all duration-300 active:scale-95 ${isActive ? "bg-blue-600 text-white"
        : "bg-gray-300 hover:bg-gray-400"}`}>Home</NavLink>
        </div>
      </div>
      <Routes>
        <Route path='/' element={<HomePage theme={theme} />} />
        <Route path='/collections' element={<Collections theme={theme} />}/>
      </Routes>
    </div>
  )
}

export default App