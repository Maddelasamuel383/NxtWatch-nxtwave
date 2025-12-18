import './index.css'
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

class Login extends Component {
  state = {
    isChecked: false,
    usernameInput: '',
    passwordInput: '',
    showSubmitError: false,
    errorMsg: '',
  }

  userName = event => {
    this.setState({usernameInput: event.target.value})
  }

  passWord = event => {
    this.setState({passwordInput: event.target.value})
  }

  onSubmitSuccess = jwtToken => {
    const {history} = this.props

    Cookies.set('jwt_token', jwtToken, {
      expires: 30,
    })
    history.replace('/')
  }

  onSubmitFailure = errorMsg => {
    console.log(errorMsg)
    this.setState({showSubmitError: true, errorMsg})
  }

  onResult = async event => {
    event.preventDefault()
    const {usernameInput, passwordInput} = this.state
    const url = 'https://apis.ccbp.in/login'
    const userDetails = {username: usernameInput, password: passwordInput}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSubmitSuccess(data.jwt_token)
    } else {
      this.onSubmitFailure(data.error_msg)
    }
  }

  onCheck = () => {
    this.setState(prevState => ({isChecked: !prevState.isChecked}))
  }

  render() {
    const {isChecked, showSubmitError, errorMsg} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="container">
        <div className="inner-con">
          <div className="image-con">
            <img
              src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
              alt="nxt watch logo"
              className="logo-img"
            />
          </div>

          <form className="form-con" onSubmit={this.onResult}>
            <label htmlFor="username" className="userLabel">
              USERNAME
            </label>
            <input
              id="username"
              className="userInput"
              type="text"
              placeHolder="Username"
              onChange={this.userName}
            />
            <label htmlFor="password" className="passwordLabel">
              PASSWORD
            </label>
            <input
              id="password"
              className="passwordInput"
              type={isChecked ? 'text' : 'password'}
              placeHolder="Password"
              onChange={this.passWord}
            />
            <div className="checkbox-con">
              <input
                id="check"
                type="checkbox"
                checked={isChecked}
                onClick={this.onCheck}
                className="check-box"
              />
              <label htmlFor="check" className="check-label">
                Show Password
              </label>
            </div>
            <button type="submit" className="loginBtn">
              Login
            </button>
            {showSubmitError && <p className="error-message">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}
export default Login
