import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeCollection } from '../Features/CollectionSlice'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

const Collections = ({theme}) => {

  const {items} = useSelector((store)=>store.collection) 
  const dispatch = useDispatch()

  return (
    <div>
      {items.length > 0 ? 
      <div className='md:flex md:flex-wrap grid grid-cols-2 gap-2 p-3 justify-start'>
      {items.map((elem)=>(
      <div key={elem.id} className='max-w-50 max-h-50 md:w-60 md:h-60 rounded-lg bg-gray-200 transition-all duration-300 hover:scale-105 hover:shadow-xl overflow-hidden relative'>
        <button
        onClick={()=>
          {
            dispatch(removeCollection(elem.id))
            toast.error('Deleted Successfully!')
          }}
          className={`px-3 py-1 text-xs font-medium ${theme==='bg-white'?'bg-white text-black':'bg-black text-white'} active:scale-90 cursor-pointer rounded absolute top-2 right-2`}>Delete</button>
        <div className='h-full w-full'>
        {elem.type==='photo'?
        <img className='h-full w-full object-cover' src={elem.src} />:
        elem.type==='video'?
        <video autoPlay muted loop className='h-full w-full object-cover' src={elem.src}></video>:''}
        </div>
      </div>
))}
  </div>
  :
  <div className='flex flex-col justify-center items-center gap-5 py-30'>
    <h1 className='text-5xl'>🔖</h1>
    <div className='text-xl md:p-0 p-2 text-center md:text-4xl'>
    <p className='text-gray-600'>No Collections Yet</p>
    <p className='text-gray-400 text-xl'>Save your favorite photos and videos.</p>
    </div>
    <Link to={'/'} className='rounded px-10 py-2 bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:scale-95 hover:scale-105 transition-all duration-200'>Explore Media</Link>
  </div>}
    </div>
)}

export default Collections