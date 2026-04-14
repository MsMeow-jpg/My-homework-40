import { useState } from 'react'

function ControlledForm() {
  const [name, setName] = useState('')
  const [isChecked, setIsChecked] = useState(false)
  const [selectedOption, setSelectedOption] = useState('react')

  const handleSubmit = (event) => {
    event.preventDefault()

    alert(
      `Name: ${name || 'Empty'}, Checkbox: ${
        isChecked ? 'Checked' : 'Not checked'
      }, Option: ${selectedOption}`
    )
  }

  return (
    <div className="homework-card">
      <h2>Controlled Form</h2>

      <form onSubmit={handleSubmit} className="form-layout">
        <div className="field-group">
          <label htmlFor="controlled-name">Name:</label>
          <input
            id="controlled-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name"
          />
        </div>

        <div className="field-group checkbox-row">
          <label htmlFor="controlled-checkbox">Accept terms</label>
          <input
            id="controlled-checkbox"
            type="checkbox"
            checked={isChecked}
            onChange={(event) => setIsChecked(event.target.checked)}
          />
        </div>

        <div className="field-group">
          <label htmlFor="controlled-select">Choose a topic:</label>
          <select
            id="controlled-select"
            value={selectedOption}
            onChange={(event) => setSelectedOption(event.target.value)}
          >
            <option value="react">React</option>
            <option value="vite">Vite</option>
            <option value="javascript">JavaScript</option>
          </select>
        </div>

        <button type="submit" className="submit-button">
          Submit Controlled Form
        </button>
      </form>

      <p>Current name: {name || '—'}</p>
      <p>Checkbox: {isChecked ? 'Checked' : 'Not checked'}</p>
      <p>Selected topic: {selectedOption}</p>
    </div>
  )
}

export default ControlledForm