import './index.css'
import Header from '../Header'
import LeftNavbar from '../LeftNavbar'
import WatchContext from '../WatchContext'
import Data from '../Data'

const Saved = () => (
  <WatchContext.Consumer>
    {value => {
      const {darkTheme, savedList} = value
      const maincon = darkTheme ? 'homecon' : 'home-con'
      return (
        <div className={maincon} data-testid="savedVideos">
          <Header />
          <div className="middle-con">
            <LeftNavbar />

            {savedList.length === 0 ? (
              <div className="no-videos-view">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
                  alt="no saved videos"
                  className="noVideos"
                />
                <h1>No saved videos found</h1>
                <p>You can save your videos while watching them</p>
              </div>
            ) : (
              savedList.map(eachitem => (
                <Data key={eachitem.id} savedDetails={eachitem} />
              ))
            )}
          </div>
        </div>
      )
    }}
  </WatchContext.Consumer>
)
export default Saved
