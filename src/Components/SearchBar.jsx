import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPhoto, fetchVideo } from '../API/MediaAPI'
import { setQuery } from '../Features/SearchSlice'

const SearchBar = ({theme}) => {
  const [search, setSearch] = useState('')
  const dispatch = useDispatch()
  const activeTab = useSelector((state)=>state.search.activeTab)

  // fetchPhoto('cat')
  // fetchVideo('horse')

  const formSubmitted=(e)=>{
    e.preventDefault()
    dispatch(setQuery(search))
    if (activeTab=='Photos' ) {
      fetchPhoto(search) 
    }
    else{
      fetchVideo(search)
    }
    setSearch('')
  }

  return (
      <form onSubmit={formSubmitted}>
        <div className='flex gap-5 justify-center'>
          <input required value={search} onChange={(e)=>{setSearch(e.target.value)}} type="text" className={`border border-gray-200 hover:shadow-xl shadow-gray-300 outline-none w-200 h-12 rounded-lg px-3 ${theme=='bg-white'?'placeholder:text-gray-400':'placeholder:text-white text-white border border-neutral-600 outline-none'}`} placeholder='Search Anything...' />
          <button className='rounded-lg w-30 bg-gray-200 hover:bg-gray-300 cursor-pointer active:scale-95 text-lg'>Search</button>
        </div>
      </form>
  )
}

export default SearchBar