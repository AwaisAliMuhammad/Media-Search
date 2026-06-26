import React, { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import HomePage from './Components/HomePage'
import { Link, Route, Routes } from 'react-router-dom'
import Collections from './Pages/Collections'
import { ToastContainer, Zoom } from 'react-toastify'
const App = () => {

  const [theme, setTheme] = useState('bg-white')

  const onClickBtn=()=>{
    if (theme=='bg-white') {
      setTheme('bg-black')
    } else {
      setTheme('bg-white')
    }
  }

  return (
    
    <div className={`w-full h-screen overflow-auto ${theme}`}>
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
      <div className={`p-2 flex justify-between items-center ${theme=='bg-black'?'bg-neutral-900':'bg-gray-100'} mb-3`}>
        <button onClick={onClickBtn} className={`px-2 py-2 w-10 h-10 rounded-xl outline-none cursor-pointer ${theme=='bg-white'?'hover:bg-gray-200':'hover:bg-gray-500'}`}>{theme=='bg-white'?<Moon color='black' fill='black' strokeWidth={0.5} />:<Sun color='white' />}</button>
        <div className='flex gap-3'>
        <Link to='/collections'>
          <button className='text-sm bg-gray-300 w-20 h-7 rounded'>Collections</button>
        </Link>
        <Link to='/'>
          <button className='text-sm bg-gray-300 w-20 h-7 rounded'>Home</button>
        </Link>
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