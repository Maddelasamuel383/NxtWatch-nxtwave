import './index.css'
import {formatDistanceToNow, parse} from 'date-fns'
import ReactPlayer from 'react-player'
import {AiOutlineLike, AiOutlineDislike} from 'react-icons/ai'
import {FaDatabase} from 'react-icons/fa'

import WatchContext from '../WatchContext'

const CardItem = props => {
  const {details} = props
  const {title, videoUrl, viewCount, publishedAt, description, channel} =
    details
  const {name, profileImageUrl, subscriberCount} = channel
  const publishDate = parse(publishedAt, 'MMM dd, yyyy', new Date())
  const publish = formatDistanceToNow(publishDate)
  return (
    <WatchContext.Consumer>
      {value => {
        const {darkTheme, likes, unlikes, like, unlike, save} = value
        const likeclass = like ? 'likee' : 'nolike'
        const unlikeclass = unlike ? 'unlikee' : null
        const main = darkTheme ? 'cardConDark' : 'cardCon'
        const btns = darkTheme ? 'buttonsDark' : 'buttons'
        const btns2 = darkTheme ? 'buttonDark' : 'button2'
        const saving = item => {
          save(item)
        }
        return (
          <div className={main}>
            <div>
              <ReactPlayer url={videoUrl} controls="true" />
              <p>{title}</p>
              <div className="bottom">
                <div className="views">
                  <p>{viewCount} views</p>
                  <p className="published">{publish}</p>
                </div>
                <div className="likes">
                  <button type="button" onClick={likes} className={btns}>
                    <AiOutlineLike />
                    <p className={likeclass}>like</p>
                  </button>
                  <button type="button" onClick={unlikes} className={btns}>
                    <AiOutlineDislike />
                    <p className={unlikeclass}>unlike</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => saving(details)}
                    className={btns2}
                  >
                    <FaDatabase />
                    <p className="save">saved</p>
                  </button>
                </div>
              </div>
              <hr />
              <div>
                <div className="breakafter">
                  <img
                    src={profileImageUrl}
                    alt="channel logo"
                    className="logo"
                  />
                  <div className="sub">
                    <p>{name}</p>
                    <p>{subscriberCount} subscribers</p>
                  </div>
                </div>
                <div>
                  <p>{description}</p>
                </div>
              </div>
            </div>
          </div>
        )
      }}
    </WatchContext.Consumer>
  )
}

export default CardItem
