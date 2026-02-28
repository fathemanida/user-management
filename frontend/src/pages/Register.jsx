import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { register } from "../features/auth/authSlice.js"
import { useNavigate } from "react-router-dom"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .reg-root {
    min-height: 100vh;
    background-color: #f8f7f2;
    display: flex;
    align-items: stretch;
    font-family: 'DM Mono', monospace;
    overflow: hidden;
  }

  /* Left decorative panel */
  .reg-panel-left {
    width: 42%;
    background-color: #1a1a0e;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem;
    overflow: hidden;
  }

  .reg-panel-left::before {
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

  .reg-panel-left::after {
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

  .reg-grid-lines {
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

  .reg-grid-line {
    flex: 1;
    background: #c8d45a;
  }

  .reg-panel-brand {
    position: relative;
    z-index: 1;
  }

  .reg-brand-mark {
    width: 40px;
    height: 40px;
    border: 2px solid #6b7a2a;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .reg-brand-mark span {
    color: #c8d45a;
    font-size: 1.1rem;
    font-weight: 500;
  }

  .reg-panel-tagline {
    color: #f8f7f2;
    font-family: 'Playfair Display', serif;
    font-size: 2.4rem;
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .reg-panel-tagline em {
    color: #c8d45a;
    font-style: italic;
  }

  .reg-panel-footer {
    position: relative;
    z-index: 1;
  }

  .reg-panel-divider {
    width: 40px;
    height: 2px;
    background: #4b5320;
    margin-bottom: 1rem;
  }

  .reg-panel-footnote {
    color: #6b7a2a;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  /* Right form panel */
  .reg-panel-right {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3rem;
    position: relative;
    background-color: #f8f7f2;
  }

  .reg-panel-right::before {
    content: 'JOIN';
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

  .reg-form-wrapper {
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

  .reg-form-header {
    margin-bottom: 2.5rem;
  }

  .reg-eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #4b5320;
    margin-bottom: 0.6rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .reg-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: #4b5320;
  }

  .reg-form-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.2rem;
    font-weight: 700;
    color: #1a1a0e;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  .reg-error-banner {
    display: flex;
    align-items: flex-start;
    gap: 0.6rem;
    background: #fff0f0;
    border-left: 3px solid #c0392b;
    padding: 0.75rem 1rem;
    margin-bottom: 1.5rem;
    animation: fadeSlideUp 0.3s ease;
  }

  .reg-error-banner p {
    color: #c0392b;
    font-size: 0.75rem;
    letter-spacing: 0.02em;
    line-height: 1.4;
  }

  .reg-field-group {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
    margin-bottom: 2rem;
  }

  .reg-field {
    position: relative;
  }

  .reg-field-label {
    display: block;
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 0.5rem;
  }

  .reg-field-input-wrap {
    position: relative;
  }

  .reg-field-input {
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

  .reg-field-input::placeholder {
    color: #bbb;
    font-size: 0.8rem;
  }

  .reg-field-input:focus {
    border-bottom-color: #4b5320;
  }

  .reg-field-underline {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 1.5px;
    background: #4b5320;
    transition: width 0.35s ease;
  }

  .reg-field-input:focus ~ .reg-field-underline {
    width: 100%;
  }

  .reg-submit-btn {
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
    transition: color 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
  }

  .reg-submit-btn::before {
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

  .reg-submit-btn:hover::before {
    left: 0;
  }

  .reg-submit-btn:hover {
    color: #c8d45a;
  }

  .reg-submit-btn-text {
    position: relative;
    z-index: 1;
  }

  .reg-submit-btn-arrow {
    position: relative;
    z-index: 1;
    display: inline-block;
    transition: transform 0.3s ease;
  }

  .reg-submit-btn:hover .reg-submit-btn-arrow {
    transform: translateX(4px);
  }

  .reg-submit-btn:disabled {
    cursor: not-allowed;
    opacity: 0.7;
  }

  .reg-loading-dots {
    display: flex;
    gap: 4px;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .reg-loading-dots span {
    width: 5px;
    height: 5px;
    background: #c8d45a;
    border-radius: 50%;
    animation: dot-bounce 1.2s infinite ease-in-out;
  }

  .reg-loading-dots span:nth-child(2) { animation-delay: 0.15s; }
  .reg-loading-dots span:nth-child(3) { animation-delay: 0.3s; }

  @keyframes dot-bounce {
    0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
    40% { transform: scale(1); opacity: 1; }
  }

  .reg-form-footer {
    margin-top: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .reg-form-footer-note {
    font-size: 0.65rem;
    color: #999;
    letter-spacing: 0.05em;
  }

  .reg-corner-mark {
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
    .reg-root {
      flex-direction: column;
    }
    .reg-panel-left {
      width: 100%;
      min-height: 220px;
      padding: 2rem;
    }
    .reg-panel-tagline {
      font-size: 1.6rem;
    }
    .reg-panel-right::before {
      font-size: 7rem;
    }
  }
`

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})

  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  )

  useEffect(() => {
    if (isSuccess) {
      navigate("/login")
    }
  }, [isSuccess, navigate])

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    
    if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 6 characters with lowercase, number, and special character';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      dispatch(register({ name, email, password }))
    }
  }

  return (
    <>
      <style>{styles}</style>
      <div className="reg-root">
        <div className="reg-panel-left">
          <div className="reg-grid-lines">
            <div className="reg-grid-line" />
            <div className="reg-grid-line" />
            <div className="reg-grid-line" />
          </div>

          <div className="reg-panel-brand">
            <div className="reg-brand-mark">
              <span>◈</span>
            </div>
            <p className="reg-panel-tagline">
              Create your <em>account.</em>
            </p>
          </div>

          <div className="reg-panel-footer">
            <div className="reg-panel-divider" />
            <p className="reg-panel-footnote">Secure · Encrypted · Trusted</p>
          </div>
        </div>

        <div className="reg-panel-right">
          <div className="reg-form-wrapper">
            <div className="reg-form-header">
              <p className="reg-eyebrow">Get started</p>
              <h1 className="reg-form-title">Register</h1>
            </div>

            {isError && (
              <div className="reg-error-banner">
                <p>{message}</p>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="reg-field-group">
                <div className="reg-field">
                  <label className="reg-field-label" htmlFor="name">Full name</label>
                  <div className="reg-field-input-wrap">
                    <input
                      id="name"
                      className="reg-field-input"
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (errors.name) {
                          setErrors({...errors, name: undefined})
                        }
                      }}
                    />
                    <div className="reg-field-underline" />
                  </div>
                  {errors.name && (
                    <p style={{
                      color: '#c0392b',
                      fontSize: '0.7rem',
                      marginTop: '0.5rem',
                      letterSpacing: '0.02em'
                    }}>{errors.name}</p>
                  )}
                </div>

                <div className="reg-field">
                  <label className="reg-field-label" htmlFor="email">Email address</label>
                  <div className="reg-field-input-wrap">
                    <input
                      id="email"
                      className="reg-field-input"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (errors.email) {
                          setErrors({...errors, email: undefined})
                        }
                      }}
                    />
                    <div className="reg-field-underline" />
                  </div>
                  {errors.email && (
                    <p style={{
                      color: '#c0392b',
                      fontSize: '0.7rem',
                      marginTop: '0.5rem',
                      letterSpacing: '0.02em'
                    }}>{errors.email}</p>
                  )}
                </div>

                <div className="reg-field">
                  <label className="reg-field-label" htmlFor="password">Password</label>
                  <div className="reg-field-input-wrap">
                    <input
                      id="password"
                      className="reg-field-input"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value)
                        if (errors.password) {
                          setErrors({...errors, password: undefined})
                        }
                      }}
                    />
                    <div className="reg-field-underline" />
                  </div>
                  {errors.password && (
                    <p style={{
                      color: '#c0392b',
                      fontSize: '0.7rem',
                      marginTop: '0.5rem',
                      letterSpacing: '0.02em'
                    }}>{errors.password}</p>
                  )}
                </div>
              </div>

              <button type="submit" className="reg-submit-btn" disabled={isLoading}>
                {isLoading ? (
                  <div className="reg-loading-dots">
                    <span /><span /><span />
                  </div>
                ) : (
                  <>
                    <span className="reg-submit-btn-text">Create Account</span>
                    <span className="reg-submit-btn-arrow">→</span>
                  </>
                )}
              </button>
            </form>

            <div className="reg-form-footer">
              <span className="reg-form-footer-note">© 2026 All rights reserved</span>
            </div>
          </div>

          <div className="reg-corner-mark" />
        </div>
      </div>
    </>
  )
}

export default Register
