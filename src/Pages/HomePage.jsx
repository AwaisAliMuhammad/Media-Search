import React from 'react'
import SearchBar from '../Components/SearchBar'
import ActiveTabs from '../Components/ActiveTabs'
import ResultShowCase from '../Components/ResultShowCase'

const HomePage = ({theme}) => {
  return (
    <div>
      <SearchBar theme={theme} />
      <ActiveTabs />
      <ResultShowCase />
    </div>
  )
}

export default HomePage