import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { login } from "../features/auth/authSlice.js"
import { useNavigate } from "react-router-dom"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .login-root {
    min-height: 100vh;
    background-color: #f8f7f2;
    display: flex;
    align-items: stretch;
    font-family: 'DM Mono', monospace;
    overflow: hidden;
  }

  /* Left decorative panel */
  .login-panel-left {
    width: 42%;
    background-color: #1a1a0e;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem;
    overflow: hidden;
  }

  .login-panel-left::before {
    content: '';
    position: absolute;
    top: -30%;
    left: -20%;
    width: 80%;
    height: 80%;
    border-radius: 50%;
    background: radial-gradient(circle, #4b5320 0%, transparent 70%);
    opacity: 0.5;
  }

  .login-panel-left::after {
    content: '';
    position: absolute;
    bottom: -20%;
    right: -10%;
    width: 60%;
    height: 60%;
    border-radius: 50%;
    background: radial-gradient(circle, #6b7a2a 0%, transparent 70%);
    opacity: 0.35;
  }

  .panel-brand {
    position: relative;
    z-index: 1;
  }

  .panel-brand-mark {
    width: 40px;
    height: 40px;
    border: 2px solid #6b7a2a;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .panel-brand-mark span {
    color: #c8d45a;
    font-size: 1.1rem;
    font-weight: 500;
  }

  .panel-tagline {
    color: #f8f7f2;
    font-family: 'Playfair Display', serif;
    font-size: 2.4rem;
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .panel-tagline em {
    color: #c8d45a;
    font-style: italic;
  }

  .panel-footer {
    position: relative;
    z-index: 1;
  }

  .panel-divider {
    width: 40px;
    height: 2px;
    background: #4b5320;
    margin-bottom: 1rem;
  }

  .panel-footnote {
    color: #6b7a2a;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  /* Vertical grid lines decoration */
  .grid-lines {
    position: absolute;
    top: 0;
    right: 0;
    width: 80px;
    height: 100%;
    display: flex;
    gap: 12px;
    padding: 0 12px;
    opacity: 0.08;
    z-index: 0;
  }

  .grid-line {
    flex: 1;
    background: #c8d45a;
  }

  /* Right form panel */
  .login-panel-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    position: relative;
    background-color: #f8f7f2;
  }

  .login-panel-right::before {
    content: 'LOGIN';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Playfair Display', serif;
    font-size: 18rem;
    font-weight: 700;
    color: #1a1a0e;
    opacity: 0.03;
    user-select: none;
    pointer-events: none;
    white-space: nowrap;
    letter-spacing: -0.05em;
  }

  .login-form-wrapper {
    width: 100%;
    max-width: 380px;
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.6s ease forwards;
  }

  @keyframes fadeSlideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .form-header {
    margin-bottom: 2.5rem;
  }

  .form-eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #4b5320;
    margin-bottom: 0.6rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .form-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: #4b5320;
  }

  .form-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.2rem;
    font-weight: 700;
    color: #1a1a0e;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  .error-banner {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    background: #fff0f0;
    border-left: 3px solid #c0392b;
    padding: 0.75rem 1rem;
    margin-bottom: 1.5rem;
    animation: fadeSlideUp 0.3s ease;
  }

  .error-banner p {
    color: #c0392b;
    font-size: 0.75rem;
    letter-spacing: 0.02em;
    line-height: 1.4;
  }

  .field-group {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2rem;
  }

  .field {
    position: relative;
  }

  .field-label {
    display: block;
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 0.5rem;
  }

  .field-input-wrap {
    position: relative;
  }

  .field-input {
    width: 100%;
    background: transparent;
    border: none;
    border-bottom: 1.5px solid #ccc;
    padding: 0.65rem 0;
    font-family: 'DM Mono', monospace;
    font-size: 0.9rem;
    color: #1a1a0e;
    outline: none;
    transition: border-color 0.25s ease;
    letter-spacing: 0.03em;
  }

  .field-input::placeholder {
    color: #bbb;
    font-size: 0.8rem;
  }

  .field-input:focus {
    border-bottom-color: #4b5320;
  }

  .field-underline {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 1.5px;
    background: #4b5320;
    transition: width 0.35s ease;
  }

  .field-input:focus ~ .field-underline {
    width: 100%;
  }

  .submit-btn {
    width: 100%;
    padding: 1rem 1.5rem;
    background: #1a1a0e;
    color: #f8f7f2;
    border: none;
    font-family: 'DM Mono', monospace;
    font-size: 0.75rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: background 0.3s ease, color 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .submit-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #4b5320;
    transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
  }

  .submit-btn:hover::before {
    left: 0;
  }

  .submit-btn:hover {
    color: #c8d45a;
  }

  .submit-btn-text {
    position: relative;
    z-index: 1;
  }

  .submit-btn-arrow {
    position: relative;
    z-index: 1;
    display: inline-block;
    transition: transform 0.3s ease;
  }

  .submit-btn:hover .submit-btn-arrow {
    transform: translateX(4px);
  }

  .submit-btn:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  .loading-dots {
    display: flex;
    gap: 4px;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .loading-dots span {
    width: 5px;
    height: 5px;
    background: #c8d45a;
    border-radius: 50%;
    animation: dot-bounce 1.2s infinite ease-in-out;
  }

  .loading-dots span:nth-child(2) { animation-delay: 0.15s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.3s; }

  @keyframes dot-bounce {
    0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
    40% { transform: scale(1); opacity: 1; }
  }

  .form-footer {
    margin-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .form-footer-note {
    font-size: 0.65rem;
    color: #999;
    letter-spacing: 0.05em;
  }

  .corner-mark {
    position: absolute;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-right: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
    opacity: 0.4;
  }

  @media (max-width: 768px) {
    .login-root {
      flex-direction: column;
    }
    .login-panel-left {
      width: 100%;
      min-height: 220px;
      padding: 2rem;
    }
    .panel-tagline {
      font-size: 1.6rem;
    }
    .login-panel-right::before {
      font-size: 7rem;
    }
  }
`

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user, isLoading, isError, message } = useSelector(
    (state) => state.auth
  )

useEffect(() => {
  if (user) {
    if (user.role === "admin") {
      navigate("/admin")
    } else {
      navigate("/dashboard")
    }
  }
}, [user, navigate])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert("Please enter both email and password")
      return
    }

    dispatch(login({ email, password }))
  }

  return (
    <>
      <style>{styles}</style>
      <div className="login-root">
        <div className="login-panel-left">
          <div className="grid-lines">
            <div className="grid-line" />
            <div className="grid-line" />
            <div className="grid-line" />
          </div>

          <div className="panel-brand">
            <div className="panel-brand-mark">
              <span>◈</span>
            </div>
            <p className="panel-tagline">
              Access your <em>workspace.</em>
            </p>
          </div>

          <div className="panel-footer">
            <div className="panel-divider" />
            <p className="panel-footnote">Secure · Encrypted · Trusted</p>
          </div>
        </div>

        <div className="login-panel-right">
          <div className="login-form-wrapper">
            <div className="form-header">
              <p className="form-eyebrow">Welcome back</p>
              <h1 className="form-title">Sign in</h1>
            </div>

            {isError && (
              <div className="error-banner">
                <p>{message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="field-group">
                <div className="field">
                  <label className="field-label" htmlFor="email">Email address</label>
                  <div className="field-input-wrap">
                    <input
                      id="email"
                      className="field-input"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <div className="field-underline" />
                  </div>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="password">Password</label>
                  <div className="field-input-wrap">
                    <input
                      id="password"
                      className="field-input"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className="field-underline" />
                  </div>
                </div>
              </div>

              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <div className="loading-dots">
                    <span /><span /><span />
                  </div>
                ) : (
                  <>
                    <span className="submit-btn-text">Continue</span>
                    <span className="submit-btn-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            <div className="form-footer">
              <span className="form-footer-note">© 2026 All rights reserved</span>
            </div>
          </div>

          <div className="corner-mark" />
        </div>
      </div>
    </>
  )
}

export default Login
