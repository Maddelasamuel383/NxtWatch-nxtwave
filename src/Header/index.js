import './index.css'
import Cookies from 'js-cookie'
import {withRouter} from 'react-router-dom'
import Popup from 'reactjs-popup'

import {FaMoon, FaRegSun} from 'react-icons/fa'
import WatchContext from '../WatchContext'

const Header = props => {
  const onLogOut = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <WatchContext.Consumer>
      {value => {
        const {darkTheme, changeTheme} = value
        const logClass = darkTheme ? 'Logout-dark' : 'Logout-light'
        const logoImg = darkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
        const headercon = darkTheme ? 'header-dark' : 'header-light'
        return (
          <div className={headercon}>
            <img src={logoImg} alt="website logo" className="logo-img" />
            <div className="right-con">
              <button
                type="button"
                className="theme-btn"
                onClick={changeTheme}
                data-testid="theme"
              >
                {darkTheme ? (
                  <FaRegSun className="theme-sun" />
                ) : (
                  <FaMoon className="theme" />
                )}
              </button>
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png "
                alt="profile"
                className="profile-img"
              />

              <Popup
                modal
                trigger={
                  <button className={logClass} type="button">
                    Logout
                  </button>
                }
              >
                {close => (
                  <div className="pop">
                    <div>
                      <p>Are you sure,you want to logout?</p>
                    </div>
                    <button
                      type="button"
                      className="trigger-button"
                      onClick={() => close()}
                    >
                      Close
                    </button>
                    <button
                      type="button"
                      className={logClass}
                      onClick={onLogOut}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </Popup>
            </div>
          </div>
        )
      }}
    </WatchContext.Consumer>
  )
}

export default withRouter(Header)
