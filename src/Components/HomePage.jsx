import React from 'react'
import SearchBar from './SearchBar'
import ActiveTabs from './ActiveTabs'
import ResultShowCase from './ResultShowCase'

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