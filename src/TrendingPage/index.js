import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaFire} from 'react-icons/fa'
import Header from '../Header'
import LeftNavbar from '../LeftNavbar'
import WatchContext from '../WatchContext'
import TrendingCall from '../TrendingCall'

const apiConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class TrendingPage extends Component {
  state = {apiStatus: apiConstants.initial, trendingData: {}}

  componentDidMount() {
    this.onResult()
  }

  onResult = async () => {
    this.setState({apiStatus: apiConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/videos/trending'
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
        publishedAt: eachitem.published_at,
        channel: {
          name: eachitem.channel.name,
          profileImageUrl: eachitem.channel.profile_image_url,
        },
      }))
      this.setState({
        apiStatus: apiConstants.success,
        trendingData: updatedData,
      })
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
    const {trendingData} = this.state
    return (
      <div>
        {trendingData.map(eachitem => (
          <TrendingCall key={eachitem.id} details={eachitem} />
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
          const trendCon = darkTheme ? 'trendcon' : 'trend-con'
          const con = darkTheme ? 'resm-b' : 'resm'
          const inner = darkTheme ? 'inner-con-dark' : 'inner-con'
          return (
            <div className={trendCon} data-testid="trending">
              <Header />
              <div className={inner}>
                <LeftNavbar />
                <div className="res">
                  <div className={con}>
                    <FaFire className="fire" />
                    <h1>TRENDING</h1>
                  </div>
                  {this.display()}
                </div>
              </div>
            </div>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}
export default TrendingPage
