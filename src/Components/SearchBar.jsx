import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../Features/SearchSlice'

const SearchBar = ({theme}) => {
  const [search, setSearch] = useState('')
  const dispatch = useDispatch()
  
  const formSubmitted=(e)=>{
    e.preventDefault()
    const query = search.trim()
    if(!query) return
    dispatch(setQuery(search))
    setSearch('')
  }

  return (
      <form onSubmit={formSubmitted}>
        <div className='flex gap-5 justify-center'>
          <input required value={search} onChange={(e)=>{setSearch(e.target.value)}} type="text" className={`border border-gray-300 hover:shadow-lg shadow-gray-100 shadow outline-none md:w-140 lg:w-200 h-10 md:h-12 rounded-lg px-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${theme=='bg-white'?'placeholder:text-gray-400':'placeholder:text-white text-white border shadow'}`} placeholder='Search photos or videos...' />
          <button className='rounded-lg w-30 bg-gray-200 hover:bg-gray-300 cursor-pointer active:scale-95 hover:scale-105 text-lg transition-all duration-200'>Search</button>
        </div>
      </form>
  )
}

export default SearchBar