import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../Features/SearchSlice'

const ActiveTabs = () => {
  const tabs =['Photos','Videos']
  const dispatch= useDispatch()
  const selectActiveTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex p-5 justify-center gap-5'>
      {tabs.map(function(elem,idx){
        return <div key={idx}>
          <button onClick={()=>{dispatch(setActiveTab(elem))}} className={`${selectActiveTab==elem? 'bg-blue-400':'bg-gray-200'} w-25 h-9 rounded-lg hover:bg-blue-500 outline-none hover:shadow-lg hover:shadow-gray-400 cursor-pointer active:scale-95 transition`}>{elem}</button>
        </div>
      })}
    </div>
  )
}

export default ActiveTabs