import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import LeftNavbar from '../LeftNavbar'
import WatchContext from '../WatchContext'
import Gamecall from '../gameCall'

const apiConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Gaming extends Component {
  state = {apiStatus: apiConstants.initial, gamingData: []}

  componentDidMount() {
    this.onResult()
  }

  onSBtn = () => {
    this.onResult()
  }

  onResult = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/gaming'
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = fetchedData.videos.map(eachitem => ({
        id: eachitem.id,
        title: eachitem.title,
        thumbnailUrl: eachitem.thumbnail_url,
        viewCount: eachitem.view_count,
      }))
      this.setState({apiStatus: apiConstants.success, gamingData: updatedData})
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  display = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.loading:
        return this.onLoading()
      case apiConstants.success:
        return this.onSuccess()
      case apiConstants.failure:
        return this.onFailure()
      default:
        return null
    }
  }

  onFailure = () => (
    <WatchContext.Consumer>
      {value => {
        const {darkTheme} = value
        const imageUrl = darkTheme
          ? 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-dark-theme-img.png'
          : 'https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png'
        return (
          <div className="failure-con">
            <img src={imageUrl} alt="failure" className="novideos-img" />
            <p className="des">No Search Results Found</p>
            <p>Try different key words or remove search filter</p>
            <button type="button">Retry</button>
          </div>
        )
      }}
    </WatchContext.Consumer>
  )

  onSuccess = () => {
    const {gamingData} = this.state
    return (
      <div className="gridset">
        {gamingData.map(eachitem => (
          <Gamecall key={eachitem.id} details={eachitem} />
        ))}
      </div>
    )
  }

  onLoading = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  render() {
    return (
      <WatchContext.Consumer>
        {value => {
          const {darkTheme} = value
          const maincon = darkTheme ? 'gameblack' : 'gamecon'
          return (
            <div className={maincon} data-testid="gaming">
              <Header />
              <div className="middlecon">
                <LeftNavbar />
                <div className="dis">{this.display()}</div>
              </div>
            </div>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}
export default Gaming
