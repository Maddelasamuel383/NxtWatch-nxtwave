import './App.css'
import {Component} from 'react'
import {Switch, Route, Redirect} from 'react-router-dom'
import WatchContext from './WatchContext'
import Login from './Login'
import Home from './Home'
import TrendingPage from './TrendingPage'
import Gaming from './Gaming'
import Saved from './Saved'
import ProtectedRoute from './ProtectedRoute'
import NotfoundPage from './NotfoundPage'
import Carddetails from './cardDetails'

// Replace your code here
class App extends Component {
  state = {darkTheme: false, like: false, unlike: false, saved: []}

  onTheme = () => {
    this.setState(prevState => ({darkTheme: !prevState.darkTheme}))
  }

  onLike = () => {
    this.setState(prevState => ({like: !prevState.true, unlike: false}))
  }

  onUnlike = () => {
    this.setState({unlike: true, like: false})
  }

  onsaved = item => {
    this.setState(prevState => ({
      saved: [...prevState.saved, item],
    }))
  }

  render() {
    const {darkTheme, like, unlike, saved} = this.state
    return (
      <WatchContext.Provider
        value={{
          darkTheme,
          changeTheme: this.onTheme,
          likes: this.onLike,
          unlikes: this.onUnlike,
          like,
          unlike,
          save: this.onsaved,
          savedList: saved,
        }}
      >
        <Switch>
          <Route exact path="/login" component={Login} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/trending" component={TrendingPage} />
          <ProtectedRoute exact path="/gaming" component={Gaming} />
          <ProtectedRoute exact path="/saved-videos" component={Saved} />
          <ProtectedRoute exact path="/videos/:id" component={Carddetails} />
          <Route path="/notfound" component={NotfoundPage} />
          <Redirect to="/notfound" />
        </Switch>
      </WatchContext.Provider>
    )
  }
}
export default App
