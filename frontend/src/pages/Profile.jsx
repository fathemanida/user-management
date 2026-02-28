import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import axios from "axios"
import { updateUser } from "../features/auth/authSlice.js"
import { useNavigate } from "react-router-dom"

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .profile-root {
    min-height: 100vh;
    background-color: #f8f7f2;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow: hidden;
  }

  .profile-root::before {
    content: 'YOU';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Playfair Display', serif;
    font-size: 22rem;
    font-weight: 700;
    color: #1a1a0e;
    opacity: 0.03;
    user-select: none;
    pointer-events: none;
    white-space: nowrap;
    letter-spacing: -0.05em;
  }

  .profile-corner-tl,
  .profile-corner-br {
    position: fixed;
    width: 40px;
    height: 40px;
    opacity: 0.25;
  }

  .profile-corner-tl {
    top: 2rem;
    left: 2rem;
    border-top: 1px solid #1a1a0e;
    border-left: 1px solid #1a1a0e;
  }

  .profile-corner-br {
    bottom: 2rem;
    right: 2rem;
    border-bottom: 1px solid #1a1a0e;
    border-right: 1px solid #1a1a0e;
  }

  .profile-content {
    width: 100%;
    max-width: 420px;
    padding: 3rem;
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 2.5rem;
    animation: fadeSlideUp 0.6s ease forwards;
  }

  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Brand */
  .profile-brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .profile-brand-mark {
    width: 36px;
    height: 36px;
    border: 2px solid #4b5320;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .profile-brand-mark span {
    color: #4b5320;
    font-size: 1rem;
  }

  .profile-brand-label {
    font-size: 0.65rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #999;
  }

  /* Header */
  .profile-header {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .profile-eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #4b5320;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .profile-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px;
    height: 1px;
    background: #4b5320;
  }

  .profile-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.2rem;
    font-weight: 700;
    color: #1a1a0e;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  /* User info row */
  .profile-user-info {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    padding: 1rem 0;
    border-top: 1px solid #e0ddd4;
    border-bottom: 1px solid #e0ddd4;
  }

  .profile-user-row {
    display: flex;
    align-items: baseline;
    gap: 0.75rem;
  }

  .profile-user-key {
    font-size: 0.6rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    color: #aaa;
    width: 50px;
    flex-shrink: 0;
  }

  .profile-user-val {
    font-size: 0.82rem;
    color: #1a1a0e;
    letter-spacing: 0.02em;
  }

  /* Upload zone */
  .profile-upload-label {
    font-size: 0.65rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #666;
    margin-bottom: 0.75rem;
    display: block;
  }

  .profile-dropzone {
    border: 1.5px dashed #ccc;
    padding: 1.75rem 1.5rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    position: relative;
    transition: border-color 0.25s ease, background 0.25s ease;
  }

  .profile-dropzone:hover {
    border-color: #4b5320;
    background: rgba(75, 83, 32, 0.03);
  }

  .profile-dropzone input[type="file"] {
    position: absolute;
    inset: 0;
    opacity: 0;
    cursor: pointer;
    width: 100%;
    height: 100%;
  }

  .profile-dropzone-icon {
    font-size: 1.4rem;
    color: #bbb;
    line-height: 1;
  }

  .profile-dropzone-text {
    font-size: 0.72rem;
    color: #999;
    letter-spacing: 0.05em;
    text-align: center;
  }

  .profile-dropzone-text em {
    color: #4b5320;
    font-style: normal;
  }

  .profile-file-selected {
    font-size: 0.68rem;
    color: #4b5320;
    letter-spacing: 0.05em;
    margin-top: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.4rem;
  }

  .profile-file-selected::before {
    content: '✓';
    font-size: 0.7rem;
  }

  /* Submit button */
  .profile-submit-btn {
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

  .profile-submit-btn::before {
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

  .profile-submit-btn:hover::before { left: 0; }
  .profile-submit-btn:hover { color: #c8d45a; }

  .profile-submit-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .profile-submit-btn span {
    position: relative;
    z-index: 1;
  }

  .profile-submit-btn-arrow {
    position: relative;
    z-index: 1;
    transition: transform 0.3s ease;
  }

  .profile-submit-btn:hover .profile-submit-btn-arrow {
    transform: translateX(4px);
  }

  /* Status messages */
  .profile-status {
    font-size: 0.7rem;
    letter-spacing: 0.05em;
    padding: 0.6rem 0;
    animation: fadeSlideUp 0.3s ease;
  }

  .profile-status.success {
    color: #4b5320;
    border-left: 2px solid #4b5320;
    padding-left: 0.75rem;
  }

  .profile-status.error {
    color: #c0392b;
    border-left: 2px solid #c0392b;
    padding-left: 0.75rem;
  }

  /* Footer */
  .profile-footer-note {
    font-size: 0.6rem;
    color: #bbb;
    letter-spacing: 0.08em;
  }

  @media (max-width: 480px) {
    .profile-content { padding: 2rem; }
    .profile-title { font-size: 1.8rem; }
    .profile-root::before { font-size: 8rem; }
  }
`

const Profile = () => {
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [image, setImage] = useState(null)
  const [status, setStatus] = useState("idle")

  const uploadHandler = async (e) => {
    e.preventDefault()

    if (!image || !user) return

    const formData = new FormData()
    formData.append("profileImage", image)

    try {
      await axios.put("http://localhost:5000/users/profile", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${user.token}`
        }
      })
      console.log("Upload successful!")
      
      const response = await axios.get("http://localhost:5000/auth/me", {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      })
      
      dispatch(updateUser(response.data))
      
      setStatus("success")
      setImage(null)
      
      setTimeout(() => {
        navigate("/dashboard")
      }, 1000)
    } catch (error) {
      console.error("Upload failed:", error)
      setStatus("error")
    }
  }

  return (
    <>
      <style>{styles}</style>
      <div className="profile-root">
        <div className="profile-corner-tl" />
        <div className="profile-corner-br" />

        <div className="profile-content">
          
          <div className="profile-header">
            <p className="profile-eyebrow">Your account</p>
            <h2 className="profile-title">Profile</h2>
          </div>

          {user && (
            <div className="profile-user-info">
              {user.name && (
                <div className="profile-user-row">
                  <span className="profile-user-key">Name</span>
                  <span className="profile-user-val">{user.name}</span>
                </div>
              )}
              <div className="profile-user-row">
                <span className="profile-user-key">Email</span>
                <span className="profile-user-val">{user.email}</span>
              </div>
              {user.profileImage && (
                <div className="profile-user-row">
                  <span className="profile-user-key">Photo</span>
                  <span className="profile-user-val">Uploaded</span>
                </div>
              )}
            </div>
          )}

          {user?.profileImage && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <label className="profile-upload-label">Current Profile Image</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <img
                  src={`http://localhost:5000/${user.profileImage}`}
                  alt="Current Profile"
                  style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid #4b5320'
                  }}
                  onError={(e) => {
                    console.log('Profile image load error:', user.profileImage);
                    console.log('Full URL:', `http://localhost:5000/${user.profileImage}`);
                  }}
                />
                <div>
                  <p style={{
                    fontSize: '0.7rem',
                    color: '#4b5320',
                    margin: 0,
                    fontWeight: 500
                  }}>Profile photo uploaded</p>
                  <p style={{
                    fontSize: '0.6rem',
                    color: '#999',
                    margin: '0.25rem 0 0 0'
                  }}>Upload a new image to replace</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={uploadHandler}>
            <label className="profile-upload-label">Profile Image</label>
            <div className="profile-dropzone">
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setImage(e.target.files?.[0] || null)
                }
              />
              <span className="profile-dropzone-icon">↑</span>
              <p className="profile-dropzone-text">
                Drop your image here or <em>browse</em>
              </p>
              {image && (
                <p className="profile-file-selected">{image.name}</p>
              )}
            </div>

            {status === "success" && (
              <p className="profile-status success">
                Image uploaded successfully! Redirecting to dashboard...
              </p>
            )}
            {status === "error" && (
              <p className="profile-status error">Upload failed. Please try again.</p>
            )}

            <button
              type="submit"
              className="profile-submit-btn"
              disabled={!image}
            >
              <span>Upload Image</span>
              <span className="profile-submit-btn-arrow">→</span>
            </button>
          </form>

          <div style={{ marginTop: '2rem' }}>
            <button
              className="profile-submit-btn"
              style={{ background: '#4b5320', borderColor: '#4b5320' }}
              onClick={() => window.location.href = '/dashboard'}
            >
              <span>← Back to Dashboard</span>
            </button>
          </div>

          <p className="profile-footer-note"> 2026 All rights reserved</p>
        </div>
      </div>
    </>
  )
}

export default Profile
