import './index.css'
import {Link} from 'react-router-dom'

const Gamecall = props => {
  const {details} = props
  const {id, title, thumbnailUrl, viewCount} = details
  return (
    <Link to={`/videos/${id}`}>
      <div className="display-con">
        <img src={thumbnailUrl} alt="video thumbnail" className="games" />
        <p>{title}</p>
        <p>{viewCount}</p>
      </div>
    </Link>
  )
}

export default Gamecall
