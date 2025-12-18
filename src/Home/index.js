import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {IoSearchSharp, IoClose} from 'react-icons/io5'
import Header from '../Header'
import LeftNavbar from '../LeftNavbar'
import WatchContext from '../WatchContext'
import HomeCall from '../HomeCall'

const apiConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    apiStatus: apiConstants.initial,
    homeData: [],
    searchInput: '',
    isBanner: true,
  }

  componentDidMount() {
    this.onResult()
  }

  onSearch = event => {
    this.setState({searchInput: event.target.value})
  }

  onBanner = () => {
    this.setState({isBanner: false})
  }

  onSBtn = () => {
    this.onResult()
  }

  onResult = async () => {
    const {searchInput} = this.state
    this.setState({apiStatus: apiConstants.loading})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/all?search=${searchInput}`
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
      this.setState({apiStatus: apiConstants.success, homeData: updatedData})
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
            <img src={imageUrl} alt="failure view" className="novideos-img" />
            <p className="des">No Search Results Found</p>
            <p>Try different key words or remove search filter</p>
            <button type="button">Retry</button>
          </div>
        )
      }}
    </WatchContext.Consumer>
  )

  onSuccess = () => {
    const {homeData} = this.state
    const hlength = homeData.length
    return hlength === 0 ? (
      <div className="failure-con">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
          alt="no videos"
          className="novideos-img"
        />
        <p className="des">Oops! Something Went Wrong</p>
        <p>We are having some trouble</p>
        <button type="button">Retry</button>
      </div>
    ) : (
      <div className="box">
        {homeData.map(eachitem => (
          <HomeCall key={eachitem.id} details={eachitem} />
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
    const {isBanner} = this.state
    return (
      <WatchContext.Consumer>
        {value => {
          const {darkTheme} = value
          const homecon = darkTheme ? 'homecon' : 'home-con'
          const bodycontent = darkTheme ? 'content-dark' : 'content-light'
          const bannerc = darkTheme ? 'banner-session-dark' : 'banner-session'
          return (
            <div className={homecon} data-testid="home">
              <Header />
              <div className="body-con">
                <LeftNavbar />
                <div className={bodycontent}>
                  {isBanner && (
                    <div className={bannerc} data-testid="banner">
                      <div className="banners">
                        <div>
                          <img
                            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                            alt="nxt watch logo"
                            className="logoo"
                          />
                          <p>Buy Nxt Watch Premium prepaid plans with UPI</p>
                          <button type="button">GET IT NOW</button>
                        </div>
                        <button
                          type="button"
                          className="closebtn"
                          data-testid="close"
                          onClick={this.onBanner}
                        >
                          <IoClose />
                        </button>
                      </div>
                    </div>
                  )}
                  <div className="searchCon">
                    <input type="search" onChange={this.onSearch} />
                    <button
                      type="button"
                      onClick={this.onSBtn}
                      data-testid="searchButton"
                    >
                      <IoSearchSharp />
                    </button>
                  </div>
                  <div>{this.display()}</div>
                </div>
              </div>
            </div>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}
export default Home
