import React from 'react'

const WatchContext = React.createContext({
  changeTheme: () => {},
  likes: () => {},
  unlikes: () => {},
  save: () => {},
  savedList: [],
})

export default WatchContext
