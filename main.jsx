import { useState, useEffect, useCallback } from 'react'
import './App.css'

const API_BASE_URL = 'http://localhost:8080/api'
const ROLES = ['Admin', 'Donor', 'Recipient', 'Logistics Coordinator']

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [currentUserRole, setCurrentUserRole] = useState('Donor')
  const [currentUserName, setCurrentUserName] = useState('')
  const [token, setToken] = useState('')

  const [drives, setDrives] = useState([])
  const [donations, setDonations] = useState([])
  const [requests, setRequests] = useState([])
  const [logisticsTasks, setLogisticsTasks] = useState([])
  const [users, setUsers] = useState([])

  const authenticatedFetch = useCallback((url, options = {}) => {
    return fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    })
  }, [token])

  const loadDrives = useCallback(async () => {
    try {
      const response = await authenticatedFetch(`${API_BASE_URL}/drives`)
      const data = await response.json()
      setDrives(data)
    } catch (error) {
      console.error('Error loading drives:', error)
    }
  }, [authenticatedFetch])

  const loadDonations = useCallback(async () => {
    try {
      const response = await authenticatedFetch(`${API_BASE_URL}/donations`)
      const data = await response.json()
      setDonations(data)
    } catch (error) {
      console.error('Error loading donations:', error)
    }
  }, [authenticatedFetch])

  const loadRequests = useCallback(async () => {
    try {
      const response = await authenticatedFetch(`${API_BASE_URL}/requests`)
      const data = await response.json()
      setRequests(data)
    } catch (error) {
      console.error('Error loading requests:', error)
    }
  }, [authenticatedFetch])

  const loadLogisticsTasks = useCallback(async () => {
    try {
      const response = await authenticatedFetch(`${API_BASE_URL}/logistics`)
      const data = await response.json()
      setLogisticsTasks(data)
    } catch (error) {
      console.error('Error loading logistics tasks:', error)
    }
  }, [authenticatedFetch])

  const loadUsers = useCallback(async () => {
    try {
      const response = await authenticatedFetch(`${API_BASE_URL}/users`)
      const data = await response.json()
      setUsers(data)
    } catch (error) {
      console.error('Error loading users:', error)
    }
  }, [authenticatedFetch])

  useEffect(() => {
    if (!isAuthenticated) return

    if (currentUserRole === 'Admin') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDrives()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDonations()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadRequests()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadLogisticsTasks()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadUsers()
    }

    if (currentUserRole === 'Donor') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDrives()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDonations()
    }

    if (currentUserRole === 'Recipient') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadRequests()
    }

    if (currentUserRole === 'Logistics Coordinator') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDrives()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadDonations()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadRequests()
      // eslint-disable-next-line react-hooks/set-state-in-effect
      loadLogisticsTasks()
    }
  }, [isAuthenticated, currentUserRole, loadDrives, loadDonations, loadRequests, loadLogisticsTasks, loadUsers])

  const handleAuthSuccess = (authData) => {
    const { user, token } = authData;
    setCurrentUserRole(user.role || 'Donor')
    setCurrentUserName(user.name || '')
    setToken(token)
    setIsAuthenticated(true)
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setCurrentUserRole('Donor')
    setCurrentUserName('')
    setToken('')
    setDrives([])
    setDonations([])
    setRequests([])
    setLogisticsTasks([])
    setUsers([])
  }

  const handleAddDrive = (drive) => {
    setDrives((prev) => [...prev, drive])
  }

  const handleAddUser = (user) => {
    setUsers((prev) => [...prev, user])
  }

  const handleAddDonation = (donation) => {
    setDonations((prev) => [...prev, donation])
  }

  const handleAddRequest = (request) => {
    setRequests((prev) => [...prev, request])
  }

  const handleAddTask = (task) => {
    setLogisticsTasks((prev) => [...prev, task])
  }

  const handleUpdateTaskStatus = (id, status) => {
    setLogisticsTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status } : task))
    )
    updateLogisticsTaskStatus(id, status, token)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>ReliefConnect</h1>
        <p className="subtitle">
          Donate essentials, coordinate logistics, and support communities in need.
        </p>
      </header>

      {!isAuthenticated && (
        <AuthView
          onAuthSuccess={handleAuthSuccess}
          defaultRole={currentUserRole}
        />
      )}

      {isAuthenticated && (
        <main className="app-main">
          <div className="header-row">
            <div>
              <h2>Welcome back, {currentUserName || currentUserRole}</h2>
              <p className="subtitle">You are signed in as {currentUserRole}.</p>
            </div>
            <button className="secondary-button" onClick={handleLogout}>
              Logout
            </button>
          </div>

          {currentUserRole === 'Admin' && (
            <AdminView
              currentUserName={currentUserName}
              drives={drives}
              donations={donations}
              requests={requests}
              users={users}
              onCreateDrive={handleAddDrive}
              onCreateUser={handleAddUser}
              token={token}
            />
          )}

          {currentUserRole === 'Donor' && (
            <DonorView
              drives={drives}
              donations={donations}
              onAddDonation={handleAddDonation}
              token={token}
            />
          )}

          {currentUserRole === 'Recipient' && (
            <RecipientView
              requests={requests}
              onAddRequest={handleAddRequest}
              token={token}
            />
          )}

          {currentUserRole === 'Logistics Coordinator' && (
            <LogisticsView
              donations={donations}
              requests={requests}
              logisticsTasks={logisticsTasks}
              onAddTask={handleAddTask}
              onUpdateTaskStatus={handleUpdateTaskStatus}
              token={token}
            />
          )}
        </main>
      )}
    </div>
  )
}

async function updateLogisticsTaskStatus(id, status, token) {
  try {
    await fetch(`${API_BASE_URL}/logistics/${id}`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ status }),
    })
  } catch (error) {
    console.error('Error updating logistics task:', error)
  }
}

function AuthView({ onAuthSuccess, defaultRole }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState(defaultRole || 'Donor')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) return
    setError('')

    try {
      const endpoint = mode === 'login' ? '/login' : '/register'
      const payload = {
        email,
        password,
        ...(mode === 'signup' && { name }),
        role,
      }

      const response = await fetch(`${API_BASE_URL}/auth${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(errorData?.message || 'Authentication failed')
      }

      const user = await response.json()
      onAuthSuccess(user)
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.')
    }
  }

  return (
    <section className="auth-layout">
      <div className="auth-card">
        <div className="auth-toggle">
          <button
            type="button"
            className={`auth-toggle-button ${
              mode === 'login' ? 'auth-toggle-active' : ''
            }`}
            onClick={() => setMode('login')}
          >
            Login
          </button>
          <button
            type="button"
            className={`auth-toggle-button ${
              mode === 'signup' ? 'auth-toggle-active' : ''
            }`}
            onClick={() => setMode('signup')}
          >
            Sign up
          </button>
        </div>

        <p className="auth-subtitle">
          {mode === 'login'
            ? 'Access your role-based dashboard.'
            : 'Create an account and begin supporting relief efforts.'}
        </p>

        {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label>
              Full name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
            />
          </label>

          <label>
            I am a
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="primary-button auth-primary-button">
            {mode === 'login' ? 'Login' : 'Create account'}
          </button>
        </form>

        <p className="auth-footer-note">
          This application uses role-based dashboards for each user type.
        </p>
      </div>
    </section>
  )
}

function AdminView({
  currentUserName,
  drives,
  donations,
  requests,
  users,
  onCreateDrive,
  onCreateUser,
  token,
}) {
  const [form, setForm] = useState({
    name: '',
    location: '',
    type: 'Food',
    urgency: 'Normal',
    startDate: '',
  })

  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Donor',
  })
  const [userMessage, setUserMessage] = useState('')
  const [userError, setUserError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.location || !form.startDate) return

    try {
      const response = await fetch(`${API_BASE_URL}/drives`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Failed to create drive')
      const newDrive = await response.json()
      onCreateDrive(newDrive)
      setForm({ name: '', location: '', type: 'Food', urgency: 'Normal', startDate: '' })
    } catch (error) {
      console.error('Error creating drive:', error)
    }
  }

  const handleCreateUser = async (e) => {
    e.preventDefault()
    if (!userForm.name || !userForm.email || !userForm.password) {
      setUserError('Name, email, and password are required.')
      return
    }

    setUserError('')
    setUserMessage('')

    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(userForm),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => null)
        throw new Error(errorData?.message || 'Failed to create user')
      }

      const newUser = await response.json()
      onCreateUser(newUser)
      setUserForm({ name: '', email: '', password: '', role: 'Donor' })
      setUserMessage('User created successfully.')
      setTimeout(() => setUserMessage(''), 4000)
    } catch (error) {
      setUserError(error.message || 'Error creating user')
      console.error('Error creating user:', error)
    }
  }

  return (
    <div className="panel">
      <h2>Admin Dashboard</h2>
      <p className="panel-description">
        Welcome, {currentUserName || 'Admin'}. Manage drives and user roles here.
      </p>

      <div className="stats-grid">
        <StatCard label="Active Drives" value={drives.length} />
        <StatCard label="Total Donations" value={donations.length} />
        <StatCard label="Requests Pending" value={requests.length} />
        <StatCard label="Users" value={users.length} />
      </div>

      <section className="section">
        <h3>Create Donation Drive</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Drive name
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Drive name"
            />
          </label>
          <label>
            Location / Region
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Location"
            />
          </label>
          <label>
            Drive type
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option>Food</option>
              <option>Clothing</option>
              <option>Shelter Supplies</option>
              <option>Medical</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Urgency
            <select
              value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value })}
            >
              <option>Normal</option>
              <option>Urgent</option>
              <option>Emergency</option>
            </select>
          </label>
          <label>
            Start date
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            />
          </label>
          <button type="submit" className="primary-button">
            Create drive
          </button>
        </form>
      </section>

      <section className="section">
        <h3>Add New User</h3>
        <form className="form-grid" onSubmit={handleCreateUser}>
          <label>
            Full name
            <input
              type="text"
              value={userForm.name}
              onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
              placeholder="Name"
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={userForm.email}
              onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              placeholder="Email"
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={userForm.password}
              onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
              placeholder="Password"
            />
          </label>
          <label>
            Role
            <select
              value={userForm.role}
              onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
            >
              <option>Admin</option>
              <option>Donor</option>
              <option>Recipient</option>
              <option>Logistics Coordinator</option>
            </select>
          </label>
          <button type="submit" className="primary-button">
            Add user
          </button>
        </form>
            {userMessage && <p style={{ color: 'green', marginTop: '1rem' }}>{userMessage}</p>}
            {userError && <p style={{ color: 'red', marginTop: '1rem' }}>{userError}</p>}
          </section>

          <section className="section">
            <h3>Users</h3>
            {users.length === 0 ? (
              <p className="empty-state">No users yet. Add one above.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )
    }

    function DonorView({ drives, donations, onAddDonation, token }) {
      const [form, setForm] = useState({
        donorName: '',
        itemName: '',
        category: 'Food',
        quantity: 1,
        condition: 'New',
        driveId: '',
        notes: '',
      })

      const handleSubmit = async (e) => {
        e.preventDefault()
        if (!form.donorName || !form.itemName) return

        try {
          const response = await fetch(`${API_BASE_URL}/donations`, {
            method: 'POST',
            headers: { 
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              ...form,
              driveId: form.driveId ? parseInt(form.driveId) : null,
            }),
          })

          if (!response.ok) throw new Error('Failed to add donation')
          const newDonation = await response.json()
          onAddDonation(newDonation)
          setForm({
            donorName: '',
            itemName: '',
            category: 'Food',
            quantity: 1,
            condition: 'New',
            driveId: '',
            notes: '',
          })
        } catch (error) {
          console.error('Error adding donation:', error)
        }
      }

      return (
        <div className="panel">
          <h2>Donor Portal</h2>
          <p className="panel-description">
            Submit donations and keep track of what you share.
          </p>

          <section className="section">
            <h3>New Donation</h3>
            <form className="form-grid" onSubmit={handleSubmit}>
              <label>
                Your name
                <input
                  type="text"
                  value={form.donorName}
                  onChange={(e) => setForm({ ...form, donorName: e.target.value })}
                  placeholder="Your full name"
                />
              </label>
              <label>
                Item name
                <input
                  type="text"
                  value={form.itemName}
                  onChange={(e) => setForm({ ...form, itemName: e.target.value })}
                  placeholder="Rice bags, blankets..."
                />
              </label>
              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Food</option>
                  <option>Clothing</option>
                  <option>Shelter Supplies</option>
                  <option>Medical</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                Quantity
                <input
                  type="number"
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                />
              </label>
              <label>
                Condition
                <select
                  value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}
                >
                  <option>New</option>
                  <option>Gently used</option>
                </select>
              </label>
              <label>
                Attach to drive (optional)
                <select
                  value={form.driveId}
                  onChange={(e) => setForm({ ...form, driveId: e.target.value })}
                >
                  <option value="">General pool</option>
                  {drives.map((drive) => (
                    <option key={drive.id} value={drive.id}>
                      {drive.name} ({drive.location})
                    </option>
                  ))}
                </select>
              </label>
              <label className="full-width">
                Notes
                <textarea
                  rows="2"
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any timing constraints or special instructions."
                />
              </label>

              <button type="submit" className="primary-button">
                Submit donation
              </button>
            </form>
          </section>

          <section className="section">
            <h3>Your Donations</h3>
            {donations.length === 0 ? (
              <p className="empty-state">No donations yet. Add one above.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Donor</th>
                      <th>Item</th>
                      <th>Category</th>
                      <th>Qty</th>
                      <th>Drive</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donations.map((donation) => {
                      const drive =
                        donation.driveId &&
                        drives.find((d) => String(d.id) === String(donation.driveId))
                      return (
                        <tr key={donation.id}>
                          <td>{donation.donorName}</td>
                          <td>{donation.itemName}</td>
                          <td>{donation.category}</td>
                          <td>{donation.quantity}</td>
                          <td>{drive ? drive.name : 'General pool'}</td>
                          <td>{donation.status}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )
    }

    function RecipientView({ requests, onAddRequest, token }) {
  const [form, setForm] = useState({
    recipientName: '',
    familySize: 1,
    itemNeeded: '',
    category: 'Food',
    quantity: 1,
    urgency: 'Normal',
    location: '',
    feedback: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.recipientName || !form.itemNeeded || !form.location) return

    try {
      const response = await fetch(`${API_BASE_URL}/requests`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(form),
      })
      if (!response.ok) throw new Error('Failed to add request')
      const newRequest = await response.json()
      onAddRequest(newRequest)
      setForm({
        recipientName: '',
        familySize: 1,
        itemNeeded: '',
        category: 'Food',
        quantity: 1,
        urgency: 'Normal',
        location: '',
        feedback: '',
      })
    } catch (error) {
      console.error('Error adding request:', error)
    }
  }

  return (
    <div className="panel">
      <h2>Recipient Portal</h2>
      <p className="panel-description">
        Request the essentials you need and track delivery status.
      </p>

      <section className="section">
        <h3>New Request</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Your name / Organization
            <input
              type="text"
              value={form.recipientName}
              onChange={(e) => setForm({ ...form, recipientName: e.target.value })}
              placeholder="Priya, local shelter..."
            />
          </label>
          <label>
            Family size / People impacted
            <input
              type="number"
              min="1"
              value={form.familySize}
              onChange={(e) => setForm({ ...form, familySize: Number(e.target.value) })}
            />
          </label>
          <label>
            Item needed
            <input
              type="text"
              value={form.itemNeeded}
              onChange={(e) => setForm({ ...form, itemNeeded: e.target.value })}
              placeholder="Dry food kits, warm clothes..."
            />
          </label>
          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Food</option>
              <option>Clothing</option>
              <option>Shelter Supplies</option>
              <option>Medical</option>
              <option>Other</option>
            </select>
          </label>
          <label>
            Quantity
            <input
              type="number"
              min="1"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
            />
          </label>
          <label>
            Urgency
            <select
              value={form.urgency}
              onChange={(e) => setForm({ ...form, urgency: e.target.value })}
            >
              <option>Normal</option>
              <option>Urgent</option>
              <option>Emergency</option>
            </select>
          </label>
          <label>
            Delivery location
            <input
              type="text"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              placeholder="Address / relief camp location"
            />
          </label>
          <label className="full-width">
            Feedback / Additional details (optional)
            <textarea
              rows="2"
              value={form.feedback}
              onChange={(e) => setForm({ ...form, feedback: e.target.value })}
              placeholder="Any medical conditions, vulnerable people, accessibility needs..."
            />
          </label>
          <button type="submit" className="primary-button">
            Submit request
          </button>
        </form>
      </section>

      <section className="section">
        <h3>Your Requests</h3>
        {requests.length === 0 ? (
          <p className="empty-state">No requests yet. Use the form above to submit one.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Item</th>
                  <th>Category</th>
                  <th>Qty</th>
                  <th>Urgency</th>
                  <th>Location</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.recipientName}</td>
                    <td>{request.itemNeeded}</td>
                    <td>{request.category}</td>
                    <td>{request.quantity}</td>
                    <td>{request.urgency}</td>
                    <td>{request.location}</td>
                    <td>{request.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

function LogisticsView({
  donations,
  requests,
  logisticsTasks,
  onAddTask,
  onUpdateTaskStatus,
  token,
}) {
  const [form, setForm] = useState({
    taskType: 'Pickup',
    relatedType: 'Donation',
    relatedId: '',
    vehicleNumber: '',
    coordinatorName: '',
    eta: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.coordinatorName || !form.vehicleNumber || !form.relatedId) return

    try {
      const response = await fetch(`${API_BASE_URL}/logistics`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...form,
          relatedId: parseInt(form.relatedId),
        }),
      })
      if (!response.ok) throw new Error('Failed to create logistics task')
      const newTask = await response.json()
      onAddTask(newTask)
      setForm({
        taskType: 'Pickup',
        relatedType: 'Donation',
        relatedId: '',
        vehicleNumber: '',
        coordinatorName: '',
        eta: '',
      })
    } catch (error) {
      console.error('Error creating logistics task:', error)
    }
  }

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await fetch(`${API_BASE_URL}/logistics/${taskId}`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus }),
      })
      onUpdateTaskStatus(taskId, newStatus)
    } catch (error) {
      console.error('Error updating status:', error)
    }
  }

  const relatedOptions =
    form.relatedType === 'Donation' ? donations : requests

  return (
    <div className="panel">
      <h2>Logistics Coordinator</h2>
      <p className="panel-description">
        Manage transport, pickups, and delivery tasks.
      </p>

      <div className="stats-grid">
        <StatCard label="Open Logistics Tasks" value={logisticsTasks.length} />
        <StatCard label="Donations" value={donations.length} />
        <StatCard label="Requests" value={requests.length} />
      </div>

      <section className="section">
        <h3>Create Logistics Task</h3>
        <form className="form-grid" onSubmit={handleSubmit}>
          <label>
            Task type
            <select
              value={form.taskType}
              onChange={(e) => setForm({ ...form, taskType: e.target.value })}
            >
              <option>Pickup</option>
              <option>Delivery</option>
              <option>Transfer</option>
            </select>
          </label>
          <label>
            Link to
            <select
              value={form.relatedType}
              onChange={(e) =>
                setForm({ ...form, relatedType: e.target.value, relatedId: '' })
              }
            >
              <option>Donation</option>
              <option>Request</option>
            </select>
          </label>
          <label>
            Select record
            <select
              value={form.relatedId}
              onChange={(e) => setForm({ ...form, relatedId: e.target.value })}
            >
              <option value="">Choose...</option>
              {relatedOptions.map((item) => (
                <option key={item.id} value={item.id}>
                  {form.relatedType === 'Donation'
                    ? `${item.itemName} from ${item.donorName}`
                    : `${item.itemNeeded} for ${item.recipientName}`}
                </option>
              ))}
            </select>
          </label>
          <label>
            Vehicle number
            <input
              type="text"
              value={form.vehicleNumber}
              onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })}
              placeholder="TN 01 AB 1234"
            />
          </label>
          <label>
            Coordinator name
            <input
              type="text"
              value={form.coordinatorName}
              onChange={(e) => setForm({ ...form, coordinatorName: e.target.value })}
              placeholder="Coordinator name"
            />
          </label>
          <label>
            ETA
            <input
              type="datetime-local"
              value={form.eta}
              onChange={(e) => setForm({ ...form, eta: e.target.value })}
            />
          </label>
          <button type="submit" className="primary-button">
            Create task
          </button>
        </form>
      </section>

      <section className="section">
        <h3>Logistics Tasks</h3>
        {logisticsTasks.length === 0 ? (
          <p className="empty-state">No logistics tasks yet. Schedule one using the form above.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Linked to</th>
                  <th>Vehicle</th>
                  <th>Coordinator</th>
                  <th>ETA</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {logisticsTasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.taskType}</td>
                    <td>{task.relatedType} #{task.relatedId}</td>
                    <td>{task.vehicleNumber}</td>
                    <td>{task.coordinatorName}</td>
                    <td>{task.eta || '-'}</td>
                    <td>
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      >
                        <option>Scheduled</option>
                        <option>In transit</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

function StatCard({ label, value }) {
  return (
    <div className="stat-card">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  )
}

export default App
