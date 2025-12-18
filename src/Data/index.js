import './index.css'
import {Link} from 'react-router-dom'

const Data = props => {
  const {savedDetails} = props
  const {id,title, thumbnailUrl, viewCount} = savedDetails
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

export default Data
