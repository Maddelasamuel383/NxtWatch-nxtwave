import './index.css'
import {formatDistanceToNow, parse} from 'date-fns'
import {Link} from 'react-router-dom'

const HomeCall = props => {
  const {details} = props
  const {id, title, thumbnailUrl, viewCount, publishedAt, channel} = details
  const {name, profileImageUrl} = channel
  const publishDate = parse(publishedAt, 'MMM dd, yyyy', new Date())
  const publish = formatDistanceToNow(publishDate)
  return (
    <Link to={`/videos/${id}`}>
      <div className="container">
        <div className="call-con">
          <img src={thumbnailUrl} alt="video thumbnail" className="thumbnail" />
          <div className="middle-con">
            <img src={profileImageUrl} alt="channel logo" className="profile" />
            <p>{title}</p>
          </div>
          <p>{name}</p>
          <div className="middle-con">
            <p>{viewCount} views</p>
            <p> {publish}</p>
          </div>
        </div>
      </div>
    </Link>
  )
}
export default HomeCall
