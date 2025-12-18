import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'

import Header from '../Header'
import LeftNavbar from '../LeftNavbar'
import WatchContext from '../WatchContext'
import CardItem from '../CardItem'

class Carddetails extends Component {
  state = {productData: []}

  componentDidMount() {
    this.onResult()
  }

  onResult = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/videos/${id}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }
    const response = await fetch(apiUrl, options)
    if (response.ok) {
      const fetchedData = await response.json()
      const updatedData = [fetchedData.video_details].map(eachitem => ({
        id: eachitem.id,
        title: eachitem.title,
        videoUrl: eachitem.video_url,
        thumbnailUrl: eachitem.thumbnail_url,
        viewCount: eachitem.view_count,
        publishedAt: eachitem.published_at,
        description: eachitem.description,
        channel: {
          name: eachitem.channel.name,
          profileImageUrl: eachitem.channel.profile_image_url,
          subscriberCount: eachitem.channel.subscriber_count,
        },
      }))
      this.setState({productData: updatedData})
    }
  }

  onSuccess = () => {
    const {productData} = this.state
    return (
      <div className="gridset">
        {productData.map(eachitem => (
          <CardItem key={eachitem.id} details={eachitem} />
        ))}
      </div>
    )
  }

  render() {
    return (
      <WatchContext.Consumer>
        {value => {
          const {darkTheme} = value
          const maincon = darkTheme ? 'gameblack' : 'gamecon'
          return (
            <div className={maincon}>
              <Header />
              <div className="middlecon">
                <LeftNavbar />
                <div className="dis">{this.onSuccess()}</div>
              </div>
            </div>
          )
        }}
      </WatchContext.Consumer>
    )
  }
}
export default Carddetails
