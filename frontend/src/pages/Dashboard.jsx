import { useDispatch, useSelector } from "react-redux"
import { logout } from "../features/auth/authSlice.js"
import { useNavigate, Link } from "react-router-dom"
import { useEffect } from "react"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .dash-root {
    min-height: 100vh;
    background-color: #f8f7f2;
    display: flex;
    align-items: stretch;
    font-family: 'DM Mono', monospace;
    overflow: hidden;
  }

  /* Left decorative panel */
  .dash-panel-left {
    width: 42%;
    background-color: #1a1a0e;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 3rem;
    overflow: hidden;
  }

  .dash-panel-left::before {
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

  .dash-panel-left::after {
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

  .dash-grid-lines {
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

  .dash-grid-line {
    flex: 1;
    background: #c8d45a;
  }

  .dash-panel-brand {
    position: relative;
    z-index: 1;
  }

  .dash-brand-mark {
    width: 40px;
    height: 40px;
    border: 2px solid #6b7a2a;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
  }

  .dash-brand-mark span {
    color: #c8d45a;
    font-size: 1.1rem;
    font-weight: 500;
  }

  .dash-panel-tagline {
    color: #f8f7f2;
    font-family: 'Playfair Display', serif;
    font-size: 2.4rem;
    line-height: 1.2;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .dash-panel-tagline em {
    color: #c8d45a;
    font-style: italic;
  }

  /* Left panel nav links */
  .dash-nav {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin-top: 2.5rem;
  }

  .dash-nav-item {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    color: #6b7a2a;
    text-decoration: none;
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    padding: 0.4rem 0;
    border-bottom: 1px solid #2a2a18;
    transition: color 0.2s ease;
  }

  .dash-nav-item:hover {
    color: #c8d45a;
  }

  .dash-nav-item::before {
    content: '—';
    color: #4b5320;
    font-size: 0.6rem;
  }

  .dash-panel-footer {
    position: relative;
    z-index: 1;
  }

  .dash-panel-divider {
    width: 40px;
    height: 2px;
    background: #4b5320;
    margin-bottom: 1rem;
  }

  .dash-panel-footnote {
    color: #6b7a2a;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
  }

  /* Right content panel */
  .dash-panel-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 3rem;
    position: relative;
    background-color: #f8f7f2;
    overflow: hidden;
  }

  .dash-panel-right::before {
    content: 'DASH';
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

  /* Top bar */
  .dash-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 3rem;
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.4s ease forwards;
  }

  .dash-topbar-left {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .dash-eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #4b5320;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .dash-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: #4b5320;
  }

  .dash-status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #4b5320;
    animation: pulse 2s infinite ease-in-out;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.8); }
  }

  /* Welcome section */
  .dash-welcome {
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.5s ease 0.1s both forwards;
    margin-bottom: 3rem;
  }

  .dash-welcome-label {
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: #999;
    margin-bottom: 0.5rem;
  }

  .dash-welcome-name {
    font-family: 'Playfair Display', serif;
    font-size: 2.8rem;
    font-weight: 700;
    color: #1a1a0e;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  .dash-welcome-name em {
    color: #4b5320;
    font-style: italic;
  }

  /* Stats row */
  .dash-stats {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 3rem;
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.5s ease 0.2s both forwards;
  }

  .dash-stat-card {
    flex: 1;
    border: 1px solid #e0ddd4;
    padding: 1.25rem 1.5rem;
    background: #fff;
    position: relative;
    overflow: hidden;
  }

  .dash-stat-card::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: #4b5320;
    transition: width 0.4s ease;
  }

  .dash-stat-card:hover::after {
    width: 100%;
  }

  .dash-stat-label {
    font-size: 0.6rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #999;
    margin-bottom: 0.5rem;
  }

  .dash-stat-value {
    font-family: 'Playfair Display', serif;
    font-size: 1.8rem;
    font-weight: 700;
    color: #1a1a0e;
    line-height: 1;
  }

  .dash-stat-sub {
    font-size: 0.6rem;
    color: #4b5320;
    letter-spacing: 0.08em;
    margin-top: 0.4rem;
  }

  /* Action section */
  .dash-actions {
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.5s ease 0.3s both forwards;
    margin-top: auto;
  }

  .dash-action-row {
    display: flex;
    gap: 1rem;
    align-items: center;
  }

  .dash-btn-profile {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1.5rem;
    border: 1.5px solid #1a1a0e;
    background: transparent;
    color: #1a1a0e;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    text-decoration: none;
    position: relative;
    overflow: hidden;
    transition: color 0.3s ease;
    cursor: pointer;
  }

  .dash-btn-profile::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #1a1a0e;
    transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
  }

  .dash-btn-profile:hover::before {
    left: 0;
  }

  .dash-btn-profile:hover {
    color: #f8f7f2;
  }

  .dash-btn-profile span {
    position: relative;
    z-index: 1;
  }

  .dash-btn-profile-arrow {
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
  }

  .dash-btn-profile:hover .dash-btn-profile-arrow {
    transform: translateX(4px);
  }

  .dash-btn-logout {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    padding: 0.85rem 1.5rem;
    border: 1.5px solid #4b5320;
    background: #4b5320;
    color: #f8f7f2;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.3s ease;
  }

  .dash-btn-logout::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: #c0392b;
    transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    z-index: 0;
  }

  .dash-btn-logout:hover::before {
    left: 0;
  }

  .dash-btn-logout:hover {
    color: #fff;
    border-color: #c0392b;
  }

  .dash-btn-logout span {
    position: relative;
    z-index: 1;
  }

  .dash-corner-mark {
    position: absolute;
    bottom: 2rem;
    right: 2rem;
    width: 50px;
    height: 50px;
    border-right: 1px solid #ccc;
    border-bottom: 1px solid #ccc;
    opacity: 0.4;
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

  @media (max-width: 768px) {
    .dash-root {
      flex-direction: column;
    }
    .dash-panel-left {
      width: 100%;
      min-height: 220px;
      padding: 2rem;
    }
    .dash-panel-tagline {
      font-size: 1.6rem;
    }
    .dash-panel-right::before {
      font-size: 6rem;
    }
    .dash-stats {
      flex-direction: column;
    }
    .dash-welcome-name {
      font-size: 2rem;
    }
    .dash-action-row {
      flex-direction: column;
      align-items: flex-start;
    }
  }
`

const Dashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  useEffect(() => {
    if (user?.profileImage) {
      console.log('Dashboard user updated:', user.profileImage);
    }
  }, [user]);

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  return (
    <>
      <style>{styles}</style>
      <div className="dash-root">
 
        <div className="dash-panel-right">
          <div className="dash-topbar">
            <div className="dash-topbar-left">
              <div className="dash-status-dot" />
              <p className="dash-eyebrow">Active session</p>
            </div>
          </div>
          <div className="dash-welcome">
            <p className="dash-welcome-label">Logged in as</p>
            <h1 className="dash-welcome-name">
              <p>Welcome {user?.name || user?.email}</p>

              {user?.profileImage && (
                <div style={{
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <img
                    src={`http://localhost:5000/${user.profileImage}`}
                    alt="Profile"
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #4b5320'
                    }}
                    onError={() => {
                      console.log('Image load error:', user.profileImage);
                      console.log('Full URL:', `http://localhost:5000/${user.profileImage}`);
                    }}
                  />
                  <div>
                    <p style={{
                      fontSize: '0.7rem',
                      color: '#666',
                      margin: 0
                    }}>Profile photo uploaded</p>
                  </div>
                </div>
              )}
            </h1>
          </div>



          <div className="dash-actions">
            <div className="dash-action-row">
              <Link to="/profile" className="dash-btn-profile">
                <span>Go to Profile</span>
                <span className="dash-btn-profile-arrow">→</span>
              </Link>

              <button className="dash-btn-logout" onClick={handleLogout}>
                <span>Logout</span>
                <span>↗</span>
              </button>
            </div>
          </div>

          <div className="dash-corner-mark" />
        </div>
      </div>
    </>
  )
}

export default Dashboard
