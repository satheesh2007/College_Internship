import { useState } from 'react'
import './App.css'

const initialUsers = [
  ['Leanne Graham', 'Sincere@april.biz'],
  ['Ervin Howell', 'Shanna@melissa.tv'],
  ['Clementine Bauch', 'Nathan@yesenia.net'],
  ['Patricia Lebsack', 'Julianne.OConner@kory.org'],
  ['Chelsey Dietrich', 'Lucio_Hettinger@annie.ca'],
  ['Mrs. Dennis Schulist', 'Karley_Dach@jasper.info'],
  ['Kurtis Weissnat', 'Telly.Hoeger@billy.biz'],
  ['Nicholas Runolfsdottir V', 'Sherwood@rosamond.me'],
  ['Glenna Reichert', 'Chaim_McDermott@dana.io'],
]

function App() {
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState(initialUsers)
  const [formData, setFormData] = useState({ name: '', email: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const name = formData.name.trim()
    const email = formData.email.trim()

    if (!name || !email) return

    setUsers((current) => [[name, email], ...current])
    setFormData({ name: '', email: '' })
  }

  return (
    <main className="app-shell">
      <h1 className="page-title">Form</h1>

      <section className="app-card">
        <h2 className="card-title">App</h2>
        <p className="greeting">this is my name John Doe</p>
        <p className="student-label">Students</p>
        <p className="student-info">i am John Doe and 20 years old</p>

        <div className="action-row">
          <button type="button" className="action-button delete-button">Delete</button>
          <button type="button" className="action-button outline-button">Outline</button>
          <button type="button" className="action-button secondary-button">Secondary</button>
          <button type="button" className="action-button default-button">Default</button>
          <button type="button" className="action-button ghost-button">Ghost</button>
        </div>

        <h3 className="count-label">Count: {count}</h3>
        <div className="counter-row">
          <button
            type="button"
            className="counter-button count-button"
            onClick={() => setCount((current) => current + 1)}
          >
            Count
          </button>
          <button
            type="button"
            className="counter-button reset-button"
            onClick={() => setCount(0)}
          >
            Reset
          </button>
        </div>

        <form className="user-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Name"
            aria-label="Name"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            aria-label="Email"
            required
          />
          <button type="submit">Add User</button>
        </form>

        <h2 className="users-title">Users</h2>
        <div className="users-table">
          <div className="users-head">
            <span>Name</span>
            <span>Email</span>
          </div>
          <div className="users-body">
            {users.map(([name, email]) => (
              <div className="user-row" key={`${name}-${email}`}>
                <span>{name}</span>
                <span>{email}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
