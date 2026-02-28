import { useEffect, useState } from "react"
import axios from "axios"
import { useDispatch } from "react-redux"
import { logout } from "../features/auth/authSlice.js"
import { toast, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  .admin-root {
    min-height: 100vh;
    background-color: #f8f7f2;
    font-family: 'DM Mono', monospace;
    position: relative;
    overflow-x: hidden;
    padding: 3rem;
  }

  .admin-root::before {
    content: 'ADMIN';
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Playfair Display', serif;
    font-size: 20rem;
    font-weight: 700;
    color: #1a1a0e;
    opacity: 0.03;
    user-select: none;
    pointer-events: none;
    white-space: nowrap;
    letter-spacing: -0.05em;
    z-index: 0;
  }

  .admin-corner-tl,
  .admin-corner-br {
    position: fixed;
    width: 40px;
    height: 40px;
    opacity: 0.25;
    z-index: 0;
  }

  .admin-corner-tl {
    top: 2rem; left: 2rem;
    border-top: 1px solid #1a1a0e;
    border-left: 1px solid #1a1a0e;
  }

  .admin-corner-br {
    bottom: 2rem; right: 2rem;
    border-bottom: 1px solid #1a1a0e;
    border-right: 1px solid #1a1a0e;
  }

  .admin-content {
    max-width: 980px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
    animation: fadeSlideUp 0.6s ease forwards;
  }

  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── Header ── */
  .admin-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 2.5rem;
    gap: 1.5rem;
    flex-wrap: wrap;
  }

  .admin-header-left {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  .admin-brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.2rem;
  }

  .admin-brand-mark {
    width: 36px; height: 36px;
    border: 2px solid #4b5320;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .admin-brand-mark span { color: #4b5320; font-size: 1rem; }

  .admin-brand-label {
    font-size: 0.7rem;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: #999;
  }

  .admin-eyebrow {
    font-size: 0.72rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: #4b5320;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .admin-eyebrow::before {
    content: '';
    display: inline-block;
    width: 20px; height: 1px;
    background: #4b5320;
  }

  .admin-title {
    font-family: 'Playfair Display', serif;
    font-size: 2.6rem;
    font-weight: 700;
    color: #1a1a0e;
    letter-spacing: -0.02em;
    line-height: 1.1;
  }

  .admin-title em { color: #4b5320; font-style: italic; }

  .admin-count {
    display: inline-flex;
    align-items: center;
    background: #1a1a0e;
    color: #f8f7f2;
    font-size: 0.7rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    padding: 0.4rem 0.9rem;
    align-self: flex-start;
  }

  /* Create user button */
  .admin-create-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.85rem 1.6rem;
    border: 1.5px solid #1a1a0e;
    background: #1a1a0e;
    color: #f8f7f2;
    font-family: 'DM Mono', monospace;
    font-size: 0.78rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.3s ease;
    white-space: nowrap;
  }

  .admin-create-btn::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: #4b5320;
    transition: left 0.4s cubic-bezier(0.4,0,0.2,1);
    z-index: 0;
  }

  .admin-create-btn:hover::before { left: 0; }
  .admin-create-btn:hover { color: #c8d45a; }
  .admin-create-btn span { position: relative; z-index: 1; }

  /* ── Table ── */
  .admin-table-wrap {
    border: 1px solid #e0ddd4;
    overflow: hidden;
    background: #fff;
  }

  .admin-table {
    width: 100%;
    border-collapse: collapse;
  }

  .admin-table thead tr { background: #1a1a0e; }

  .admin-table th {
    font-size: 0.72rem;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: #c8d45a;
    padding: 1.1rem 1.4rem;
    text-align: left;
    font-weight: 400;
  }

  .admin-table td {
    padding: 1.1rem 1.4rem;
    border-bottom: 1px solid #e0ddd4;
    color: #1a1a0e;
    font-family: 'DM Mono', monospace;
    font-size: 0.82rem;
    vertical-align: middle;
  }

  .admin-user-cell {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .admin-user-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    object-fit: cover;
    border: 2px solid #e0ddd4;
    background: #f8f7f2;
  }

  .admin-user-info {
    flex: 1;
  }

  .admin-user-name {
    font-weight: 500;
    color: #1a1a0e;
  }

  .admin-user-email {
    font-size: 0.75rem;
    color: #666;
  }

  .admin-user-number {
    background: #4b5320;
    color: #f8f7f2;
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.2rem 0.4rem;
    border-radius: 12px;
    min-width: 24px;
    text-align: center;
  }

  .admin-table tbody tr:last-child { border-bottom: none; }
  .admin-table tbody tr:hover { background: #faf9f5; }

  .admin-table td {
    padding: 1.1rem 1.4rem;
    font-size: 0.9rem;
    color: #444;
    letter-spacing: 0.02em;
  }

  .admin-table td:first-child { color: #1a1a0e; font-size: 0.95rem; }

  /* Role badge */
  .admin-role-badge {
    display: inline-block;
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    padding: 0.25rem 0.7rem;
  }

  .admin-role-badge.admin {
    background: rgba(75,83,32,0.1);
    color: #4b5320;
    border: 1px solid rgba(75,83,32,0.25);
  }

  .admin-role-badge.user {
    background: rgba(26,26,14,0.05);
    color: #888;
    border: 1px solid #e0ddd4;
  }

  /* Actions cell */
  .admin-actions-cell { display: flex; gap: 0.5rem; align-items: center; }

  /* Delete button */
  .admin-delete-btn {
    display: inline-flex;
    align-items: center;
    padding: 0.45rem 1rem;
    border: 1.5px solid #e0ddd4;
    background: transparent;
    color: #aaa;
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.3s ease, border-color 0.3s ease;
  }

  .admin-delete-btn::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: #c0392b;
    transition: left 0.35s cubic-bezier(0.4,0,0.2,1);
    z-index: 0;
  }

  .admin-delete-btn:hover::before { left: 0; }
  .admin-delete-btn:hover { color: #fff; border-color: #c0392b; }
  .admin-delete-btn span { position: relative; z-index: 1; }

  /* ── Confirm Modal ── */
  .admin-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(26, 26, 14, 0.55);
    backdrop-filter: blur(3px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: overlayIn 0.2s ease forwards;
  }

  @keyframes overlayIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .admin-modal {
    background: #f8f7f2;
    width: 100%;
    max-width: 420px;
    padding: 2.5rem;
    position: relative;
    animation: modalIn 0.25s ease forwards;
    border-top: 3px solid #1a1a0e;
  }

  @keyframes modalIn {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .admin-modal-icon {
    font-size: 1.6rem;
    margin-bottom: 1rem;
    line-height: 1;
  }

  .admin-modal-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 700;
    color: #1a1a0e;
    margin-bottom: 0.6rem;
    letter-spacing: -0.02em;
  }

  .admin-modal-message {
    font-size: 0.82rem;
    color: #666;
    line-height: 1.6;
    letter-spacing: 0.02em;
    margin-bottom: 2rem;
  }

  .admin-modal-message strong {
    color: #1a1a0e;
    font-weight: 500;
  }

  .admin-modal-actions {
    display: flex;
    gap: 0.75rem;
  }

  .admin-modal-cancel {
    flex: 1;
    padding: 0.8rem 1rem;
    border: 1.5px solid #e0ddd4;
    background: transparent;
    color: #999;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
  }

  .admin-modal-cancel:hover {
    border-color: #1a1a0e;
    color: #1a1a0e;
  }

  .admin-modal-confirm {
    flex: 1;
    padding: 0.8rem 1rem;
    border: 1.5px solid #c0392b;
    background: #c0392b;
    color: #fff;
    font-family: 'DM Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.15em;
    text-transform: uppercase;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: color 0.3s ease;
  }

  .admin-modal-confirm::before {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: #96281b;
    transition: left 0.35s cubic-bezier(0.4,0,0.2,1);
    z-index: 0;
  }

  .admin-modal-confirm:hover::before { left: 0; }
  .admin-modal-confirm span { position: relative; z-index: 1; }

  /* ── Loading ── */
  .admin-loading {
    min-height: 100vh;
    background-color: #f8f7f2;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'DM Mono', monospace;
  }

  .admin-loading-dots { display: flex; gap: 6px; align-items: center; }

  .admin-loading-dots span {
    width: 7px; height: 7px;
    background: #4b5320;
    border-radius: 50%;
    animation: dot-bounce 1.2s infinite ease-in-out;
  }

  .admin-loading-dots span:nth-child(2) { animation-delay: 0.15s; }
  .admin-loading-dots span:nth-child(3) { animation-delay: 0.3s; }

  @keyframes dot-bounce {
    0%, 80%, 100% { transform: scale(0.7); opacity: 0.4; }
    40% { transform: scale(1); opacity: 1; }
  }

  /* Empty */
  .admin-empty {
    padding: 3.5rem 1.4rem;
    text-align: center;
    color: #bbb;
    font-size: 0.82rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
  }

  /* Footer */
  .admin-footer { margin-top: 2rem; }
  .admin-footer-note { font-size: 0.68rem; color: #bbb; letter-spacing: 0.08em; }

  @media (max-width: 640px) {
    .admin-root { padding: 2rem 1.25rem; }
    .admin-title { font-size: 1.9rem; }
    .admin-root::before { font-size: 6rem; }
    .admin-table th, .admin-table td { padding: 0.85rem 0.9rem; }
    .admin-header { flex-direction: column; align-items: flex-start; }
    .admin-modal { margin: 1rem; }
  }
`;

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmId, setConfirmId] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(5);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [formErrors, setFormErrors] = useState({});

  const userInfo = JSON.parse(localStorage.getItem("user") || "null");
  const adminInfo = userInfo?.role === "admin" ? userInfo : null;

  const dispatch = useDispatch();

  const fetchUsers = async () => {
    try {
      console.log("Admin info:", adminInfo);
      console.log("Admin token:", adminInfo?.token);

      const { data } = await axios.get("http://localhost:5000/admin/users", {
        headers: { Authorization: "Bearer " + (adminInfo?.token || "") },
      });

      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.error("Fetch users error:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(user => 
      user.role !== 'admin' && (
        (user.name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
        (user.email?.toLowerCase() || '').includes(searchQuery.toLowerCase())
      )
    );
    setFilteredUsers(filtered);
  }, [users, searchQuery]);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const deleteUser = async (id) => {
    try {
      await axios.delete("http://localhost:5000/admin/users/" + id, {
        headers: { Authorization: "Bearer " + (adminInfo?.token || "") },
      });

      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));
    } catch (error) {
      console.error(error);
    } finally {
      setConfirmId(null);
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const passwordRegex = /^(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
    return passwordRegex.test(password);
  };

  const validateCreateForm = () => {
    const newErrors = {};
    
    if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    
    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!editingUser && !formData.password) {
      newErrors.password = 'Password is required for new users';
    } else if (!editingUser && formData.password && !validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 6 characters with lowercase, number, and special character';
    }
    
    setFormErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const createUser = async (e) => {
    e.preventDefault();
    if (validateCreateForm()) {
      try {
        const { data } = await axios.post("http://localhost:5000/admin/users", formData, {
          headers: { Authorization: `Bearer ${adminInfo?.token || ""}` },
        });
        setUsers((prevUsers) => [...prevUsers, data]);
        setShowCreateModal(false);
        setFormData({ name: '', email: '', password: '', role: 'user' });
        setFormErrors({});
        toast.success('User created successfully!');
      } catch (error) {
        console.error("Create user error:", error);
        toast.error('Failed to create user');
      }
    }
  };

  const updateUser = async (e) => {
    e.preventDefault();
    if (!editingUser) return;
    
    if (validateCreateForm()) {
      try {
        const { data } = await axios.put(
          "http://localhost:5000/admin/users/" + editingUser._id, 
          { name: formData.name, email: formData.email, role: formData.role },
          { headers: { Authorization: `Bearer ${adminInfo?.token || ""}` } }
        );
        
        setUsers((prevUsers) => 
          prevUsers.map((user) => user._id === editingUser._id ? data : user)
        );
        setShowEditModal(false);
        setEditingUser(null);
        setFormData({ name: '', email: '', password: '', role: 'user' });
        setFormErrors({});
        toast.success('User updated successfully!');
      } catch (error) {
        console.error("Update user error:", error);
        toast.error('Failed to update user');
      }
    }
  };

  const openEditModal = (user) => {
    setEditingUser(user);
    setFormData({
      name: user.name,
      email: user.email,
      password: '',
      role: user.role
    });
    setFormErrors({});
    setShowEditModal(true);
  };

  const userToDelete = users.find((u) => u._id === confirmId);

  if (loading) {
    return (
      <>
        <style>{styles}</style>
        <div className="admin-loading">
          <div className="admin-loading-dots">
            <span /><span /><span />
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      {showCreateModal && (
        <div className="admin-modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-icon">+</div>
            <h2 className="admin-modal-title">Create User</h2>
            <form onSubmit={createUser}>
              <div style={{ marginBottom: '1rem' }}>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({...formData, name: e.target.value})
                    if (formErrors.name) {
                      setFormErrors({...formErrors, name: undefined})
                    }
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '0.8rem'
                  }}
                />
                {formErrors.name && (
                  <p style={{
                    color: '#c0392b',
                    fontSize: '0.7rem',
                    marginTop: '0.3rem',
                    letterSpacing: '0.02em'
                  }}>{formErrors.name}</p>
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({...formData, email: e.target.value})
                    if (formErrors.email) {
                      setFormErrors({...formErrors, email: undefined})
                    }
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '0.8rem'
                  }}
                />
                {formErrors.email && (
                  <p style={{
                    color: '#c0392b',
                    fontSize: '0.7rem',
                    marginTop: '0.3rem',
                    letterSpacing: '0.02em'
                  }}>{formErrors.email}</p>
                )}
                <input
                  type="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={(e) => {
                    setFormData({...formData, password: e.target.value})
                    if (formErrors.password) {
                      setFormErrors({...formErrors, password: undefined})
                    }
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '0.8rem'
                  }}
                />
                {formErrors.password && (
                  <p style={{
                    color: '#c0392b',
                    fontSize: '0.7rem',
                    marginTop: '0.3rem',
                    letterSpacing: '0.02em'
                  }}>{formErrors.password}</p>
                )}
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '1rem'
                  }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-modal-cancel"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-modal-confirm"
                  style={{ background: '#4b5320', borderColor: '#4b5320' }}
                >
                  <span>Create</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showEditModal && (
        <div className="admin-modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-icon">✎</div>
            <h2 className="admin-modal-title">Edit User</h2>
            <form onSubmit={updateUser}>
              <div style={{ marginBottom: '1rem' }}>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({...formData, name: e.target.value})
                    if (formErrors.name) {
                      setFormErrors({...formErrors, name: undefined})
                    }
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '0.8rem'
                  }}
                />
                {formErrors.name && (
                  <p style={{
                    color: '#c0392b',
                    fontSize: '0.7rem',
                    marginTop: '0.3rem',
                    letterSpacing: '0.02em'
                  }}>{formErrors.name}</p>
                )}
                <input
                  type="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({...formData, email: e.target.value})
                    if (formErrors.email) {
                      setFormErrors({...formErrors, email: undefined})
                    }
                  }}
                  required
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '0.8rem'
                  }}
                />
                {formErrors.email && (
                  <p style={{
                    color: '#c0392b',
                    fontSize: '0.7rem',
                    marginTop: '0.3rem',
                    letterSpacing: '0.02em'
                  }}>{formErrors.email}</p>
                )}

                <select
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value})}
                  style={{
                    width: '100%',
                    padding: '0.6rem',
                    border: '1px solid #e0ddd4',
                    fontFamily: 'DM Mono, monospace',
                    fontSize: '0.82rem',
                    marginBottom: '1rem'
                  }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="admin-modal-cancel"
                  onClick={() => setShowEditModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="admin-modal-confirm"
                  style={{ background: '#4b5320', borderColor: '#4b5320' }}
                >
                  <span>Update</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmId && (
        <div className="admin-modal-overlay" onClick={() => setConfirmId(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-icon">⚠</div>
            <h2 className="admin-modal-title">Delete User</h2>
            <p className="admin-modal-message">
              Are you sure you want to delete{" "}
              <strong>{userToDelete?.name || userToDelete?.email}</strong>?
              This action cannot be undone.
            </p>
            <div className="admin-modal-actions">
              <button
                className="admin-modal-cancel"
                onClick={() => setConfirmId(null)}
              >
                Cancel
              </button>
              <button
                className="admin-modal-confirm"
                onClick={() => deleteUser(confirmId)}
              >
                <span>Yes, Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="admin-root">
        <div className="admin-corner-tl" />
        <div className="admin-corner-br" />

        <div className="admin-content">
          <div className="admin-header">
            <div className="admin-header-left">
              <div className="admin-brand">
                <div className="admin-brand-mark"><span>◈</span></div>
                <p className="admin-brand-label">Admin Panel</p>
              </div>
              <p className="admin-eyebrow">User management</p>
              <h1 className="admin-title">All <em>Users</em></h1>
              <span className="admin-count">{users.length} registered</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button className="admin-create-btn" onClick={() => setShowCreateModal(true)}>
                <span>+ Create User</span>
              </button>
              <button 
                className="admin-create-btn" 
                onClick={handleLogout}
                style={{ background: '#c0392b', borderColor: '#c0392b' }}
              >
                <span>Logout</span>
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.8rem 1.2rem',
                border: '1.5px solid #e0ddd4',
                background: '#fff',
                fontFamily: 'DM Mono, monospace',
                fontSize: '0.82rem',
                letterSpacing: '0.02em',
                outline: 'none',
                transition: 'border-color 0.2s ease'
              }}
              onFocus={(e) => e.target.style.borderColor = '#4b5320'}
              onBlur={(e) => e.target.style.borderColor = '#e0ddd4'}
            />
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.length === 0 ? (
                  <tr>
                    <td colSpan={5}>
                      <div className="admin-empty">No users found</div>
                    </td>
                  </tr>
                ) : (
                  currentUsers.map((user, index) => (
                    <tr key={user._id || `user-${index}`}>
                      <td>
                        <div className="admin-user-number">
                          {indexOfFirstUser + index + 1}
                        </div>
                      </td>
                      <td>
                        <div className="admin-user-cell">
                          {user.profileImage ? (
                            <img 
                              src={`http://localhost:5000/${user.profileImage}`}
                              alt={user.name}
                              className="admin-user-avatar"
                            />
                          ) : (
                            <div className="admin-user-avatar" style={{
                              background: '#e0ddd4',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#999',
                              fontSize: '0.8rem'
                            }}>
                              no image
                            </div>
                          )}
                          <div className="admin-user-info">
                            <div className="admin-user-name">{user.name}</div>
                            <div className="admin-user-email">{user.email}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className={`admin-role-badge ${user.role}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        <div className="admin-actions-cell">
                          <button
                            className="admin-delete-btn"
                            onClick={() => openEditModal(user)}
                            style={{ marginRight: '0.5rem' }}
                          >
                            <span>Edit</span>
                          </button>
                          <button
                            className="admin-delete-btn"
                            onClick={() => setConfirmId(user._id)}
                          >
                            <span>Delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div style={{ 
              marginTop: '1.5rem', 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #e0ddd4',
                  background: currentPage === 1 ? '#f0f0f0' : '#fff',
                  color: currentPage === 1 ? '#ccc' : '#1a1a0e',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                }}
              >
                Previous
              </button>
              
              <span style={{ 
                fontSize: '0.8rem', 
                color: '#666', 
                fontFamily: 'DM Mono, monospace'
              }}>
                Page {currentPage} of {totalPages}
              </span>
              
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #e0ddd4',
                  background: currentPage === totalPages ? '#f0f0f0' : '#fff',
                  color: currentPage === totalPages ? '#ccc' : '#1a1a0e',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                }}
              >
                Next
              </button>
            </div>
          )}

          <div className="admin-footer">
            <p className="admin-footer-note"> 2026 All rights reserved</p>
          </div>
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </>
  );
};

export default AdminDashboard;
