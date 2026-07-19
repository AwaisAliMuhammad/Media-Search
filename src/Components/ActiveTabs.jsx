import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTab } from '../Features/SearchSlice'

const ActiveTabs = () => {
  const tabs =['Photos','Videos']
  const dispatch= useDispatch()
  const selectActiveTab = useSelector((state)=>state.search.activeTab)

  return (
    <div className='flex py-6 justify-center gap-5'>
      {tabs.map((elem)=>(
          <button key={elem}
          onClick={()=>{dispatch(setActiveTab(elem))}}
          className={`${selectActiveTab === elem ? 'bg-blue-600 text-white':'bg-gray-200'} w-28 h-9 rounded-lg hover:bg-blue-700 hover:text-white focus:ring-2 focus:ring-blue-500 hover:shadow-lg hover:shadow-gray-400 cursor-pointer active:scale-95 hover:scale-105 transition-all duration-200`}>
            {elem}
          </button>
      ))}
    </div>
  )
}

export default ActiveTabs