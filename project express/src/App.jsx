import { useState } from 'react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  return (
    <main className="form-page">
      <section className="form-card" aria-labelledby="form-title">
        <div className="form-heading">
          <span className="form-kicker">Contact details</span>
          <h1 id="form-title">Tell us about yourself</h1>
          <p>Fill in the form below and we will get back to you.</p>
        </div>

        {submitted ? (
          <div className="success-message" role="status">
            <div className="success-icon">✓</div>
            <h2>Thank you, {formData.name}!</h2>
            <p>Your details have been submitted successfully.</p>
            <button
              type="button"
              className="submit-button"
              onClick={() => {
                setFormData({ name: '', email: '', phone: '', age: '', message: '' })
                setSubmitted(false)
              }}
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <div className="field-row">
              <label className="field">
                <span>Full name</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                />
              </label>

              <label className="field">
                <span>Email address</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  required
                />
              </label>
            </div>

            <div className="field-row">
              <label className="field">
                <span>Phone number</span>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 555 000 0000"
                />
              </label>

              <label className="field">
                <span>Age</span>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Your age"
                  min="1"
                  max="120"
                />
              </label>
            </div>

            <label className="field">
              <span>Message</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write a short message..."
                rows="5"
              />
            </label>

            <button type="submit" className="submit-button">
              Submit details
            </button>
          </form>
        )}
      </section>
    </main>
  )
}

export default App
