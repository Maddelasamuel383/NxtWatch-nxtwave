import './index.css'
import {formatDistanceToNow} from 'date-fns'
import {Link} from 'react-router-dom'
import WatchContext from '../WatchContext'

const TrendingCall = props => {
  const {details} = props
  const {id,title, thumbnailUrl, viewCount, publishedAt} = details
  const publishDate = new Date(publishedAt)
  const publish = formatDistanceToNow(publishDate)
  return (
    <WatchContext.Consumer>
      {value => {
        const {darkTheme} = value
        const cla = darkTheme ? 'tcon' : 't-con'
        const inner = darkTheme ? 'inner-dark' : 'inner-con'
        return (
          <Link to={`/videos/${id}`}>
            <div className={cla}>
              <div className={inner}>
                <img
                  src={thumbnailUrl}
                  alt="video thumbnail"
                  className="images"
                />
                <div className="des-con">
                  <p>{title}</p>
                  <div className="view">
                    <p>{viewCount}</p>
                    <p>{publish}</p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        )
      }}
    </WatchContext.Consumer>
  )
}

export default TrendingCall
