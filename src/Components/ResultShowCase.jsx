import React, { useEffect } from 'react'
import { fetchPhoto, fetchVideo } from '../API/MediaAPI'
import { useDispatch, useSelector } from 'react-redux'
import { setError, setLoading, setResults } from '../Features/SearchSlice'
import { Bookmark } from 'lucide-react'
import { addCollection } from '../Features/CollectionSlice'
import { toast } from 'react-toastify'

const ResultShowCase = () => {
  const dispatch = useDispatch()
  const {query,activeTab,results,loading,error} = useSelector((store)=>store.search)
  const {items} = useSelector((store)=>store.collection)
  
  useEffect(()=>{
    const getData=async()=>{
      if(!query.trim()){
        dispatch(setResults([]))
        return
      }

      dispatch(setLoading(true))
      dispatch(setError(null))
    try{
      let data = []
      if (activeTab==='Photos') {
       data = await fetchPhoto(query)
    }
    else if(activeTab==='Videos'){
       data = await fetchVideo(query)
    }
    else{
      throw new Error('Invalid media type selected.')
    }
     dispatch(setResults(data))
  }
  catch(err){
    dispatch(setError(err.message))
  }
  finally{
    dispatch(setLoading(false))
  }
  }
  getData()
  },[query,activeTab,dispatch])

  if(loading){
    return <div>
      <h1 className='text-2xl flex justify-center items-center mt-40'>Loading
      <span className='animate-bounce [animation-delay:10ms]'>.</span>
      <span className='animate-bounce [animation-delay:70ms]'>.</span>
      <span className='animate-bounce [animation-delay:200ms]'>.</span>
      </h1>  
    </div>
  }

  if(error){
    return <h1>Error: {error}</h1>
  }

  const savedCollection=(items)=>{
    if(!isSave(items.id)){
    dispatch(addCollection(items))
    toast.success('Saved in Collections!')
    }
    else{
      toast.info('Already Saved in Collections!')
    }
  }

  const isSave =(id)=>{
    return items.some((item)=>item.id === id)
  }

  return (
    <div>
      <div className='md:flex md:flex-wrap grid grid-cols-2 gap-2 p-3 justify-center'>
      {activeTab === 'Photos'?
      results.map((e)=>{
        return <div key={e.id} className='md:w-60 md:h-60 bg-purple-200 rounded-lg relative overflow-hidden'>
                  <button onClick={()=>savedCollection(e)} className='absolute right-0 cursor-pointer active:scale-90 p-1'><Bookmark fill={isSave(e.id)? 'black':'white'} color='black' size={24} /></button>
                  <div className='h-full w-full'>
                  <h1 className='text-sm text-white capitalize px-2 absolute bottom-0'>{e.title}</h1>
                  <img className='h-full w-full object-cover' src={e.thumbnail} alt={e.title}/>
                  </div>
              </div>
      }):activeTab === 'Videos'?
      results.map((e)=>{
        return <div key={e.id} className='w-50 h-50 md:w-60 md:h-60 bg-purple-200 rounded-lg relative overflow-hidden'>
                  <button onClick={()=>savedCollection(e)} className='absolute right-0 cursor-pointer active:scale-90 p-1'><Bookmark fill={isSave(e.id)? 'black':'white'} color='black' size={24} /></button>
                  <div className='h-full w-full'>
                  <h1 className='text-sm text-white capitalize px-2 absolute bottom-0'>{e.title}</h1>
                  <video autoPlay playsInline muted loop className='h-full w-full object-cover' src={e.src}></video>
                  </div>
              </div>
      }):''}
      </div>
    </div>
  )
}

export default ResultShowCase