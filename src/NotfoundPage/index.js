import './index.css'
import WatchContext from '../WatchContext'
import Header from '../Header'
import LeftNavbar from '../LeftNavbar'

const NotfoundPage = () => (
  <WatchContext.Consumer>
    {value => {
      const {darkTheme} = value
      const homeco = darkTheme ? 'homecon' : 'home-con'
      const imageUrl = darkTheme
        ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-dark-theme-img.png'
        : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-not-found-light-theme-img.png'
      return (
        <div className={homeco}>
          <Header />
          <div className="body-con">
            <LeftNavbar />
            <div>
              <img src={imageUrl} alt="not found" className="nfImg" />
            </div>
          </div>
        </div>
      )
    }}
  </WatchContext.Consumer>
)
export default NotfoundPage
