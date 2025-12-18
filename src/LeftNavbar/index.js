import './index.css'
import {Component} from 'react'
import {Link} from 'react-router-dom'
import {MdHome} from 'react-icons/md'
import {FaFire, FaDatabase} from 'react-icons/fa'
import {SiYoutubegaming} from 'react-icons/si'
import WatchContext from '../WatchContext'

class LeftNavbar extends Component {
  render() {
    return (
      <WatchContext.Consumer>
        {value => {
          const {darkTheme} = value
          const homeClass = darkTheme ? 'navcon' : 'nav-con'
          return (
            <div>
              <div className={homeClass}>
                <div className="side-tags">
                  <MdHome className="image" />
                  <Link to="/">
                    <p>Home</p>
                  </Link>
                </div>
                <div className="side-tags">
                  <FaFire className="image" />
                  <Link to="/trending">
                    <p>Trending</p>
                  </Link>
                </div>
                <div className="side-tags">
                  <SiYoutubegaming className="image" />
                  <Link to="/gaming">
                    <p>Gaming</p>
                  </Link>
                </div>
                <div className="side-tags">
                  <FaDatabase className="image" />
                  <Link to="/saved-videos">
                    <p>Saved Videos</p>
                  </Link>
                </div>
                <div className="bottom-con">
                  <p>Contact us</p>
                  <div className="social">
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
                      alt="facebook logo"
                      className="fb"
                    />
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png "
                      alt="twitter logo"
                      className="fb"
                    />
                    <img
                      src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png "
                      alt="linked in logo"
                      className="fb"
                    />
                  </div>
                  <p>
                    Enjoy! Now to see your <br /> channels and <br />{' '}
                    recommendations!
                  </p>
                </div>
              </div>
            </div>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}

export default LeftNavbar
