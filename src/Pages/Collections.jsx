import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeCollection } from '../Features/CollectionSlice'
import { toast } from 'react-toastify'

const Collections = ({theme}) => {

  const {items} = useSelector((store)=>store.collection) 
  const dispatch = useDispatch()

  return (
    <div className='flex flex-wrap gap-2 p-3 justify-start'>
        {items.map((elem,idx)=>{
        return <div key={idx} className='w-60 h-60 bg-gray-200 rounded-xl overflow-hidden relative'>
          <button onClick={()=>dispatch(removeCollection(elem.id),toast.error('Deleted Successfully!'))} className={`text-sm w-13 ${theme=='bg-white'?'bg-white text-black':'bg-black text-white'} active:scale-90 cursor-pointer  rounded absolute top-2 right-2`}>Delete</button>
          <div className='h-full w-full'>
          {/* <h1 className='absolute bottom-0 text-white px-2 capitalize'>{elem.title}</h1> */}
          {elem.type=='photo'?
          <img className='h-full w-full object-cover' src={elem.src} />:
          elem.type=='video'?
          <video autoPlay muted loop className='h-full w-full object-cover' src={elem.src}></video>:''}
          </div>
        </div>
})}
    </div>
)}

export default Collections