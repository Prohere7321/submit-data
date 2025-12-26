
import { useRef, useState } from 'react'
import './App.css'

function App() {

  // Form states
  const [username, setUsername] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [gender, setGender] = useState("");
  const [role, setRole] = useState("");
  const [hobbies, setHobbies] = useState([]);

  // To toggle between form view and submission view
  const [submitted, setSubmitted] = useState(false);

  // Option arrays
  const genderOptions = [
    { label: "Male", value: "Male" },
    { label: "Female", value: "Female" },
    { label: "Others", value: "Others" },
  ];

  const hobbyOptions = [
    { label: "Music", value: "Music" },
    { label: "Movies", value: "Movies" },
    { label: "Plastic Model", value: "Plastic Model" },
  ];

  const roleOptions = [
    { label: "General Staff", value: "General staff" },
    { label: "Developer", value: "Developer" },
    { label: "System Analyst", value: "System Analyst" },
  ];

  // Checkbox handler
  function onHobbiesToggle(event) {
    const targetValue = event.target.value;
    const isChecked = event.target.checked;

    if (!isChecked) {
      setHobbies((prev) => prev.filter((item) => item !== targetValue));
    } else {
      setHobbies((prev) => [...prev, targetValue]);
    }
  }

  // Handle form submit
  function handleSubmit(event) {
    event.preventDefault(); // prevent page reload
    setSubmitted(true);
  }

  // Handle go back to form
  function handleBack() {
    setSubmitted(false);
  }

  // Optional: refs for checkboxes (example in hint)
  const hobbyRef = useRef([]);

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>Registration Form</h2>

      { !submitted ? (
        // --- Form view ---
        <form onSubmit={handleSubmit}>
          <div>
            Username:
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            Firstname:
            <input
              type="text"
              value={firstname}
              onChange={(e) => setFirstname(e.target.value)}
            />
          </div>

          <div>
            Lastname:
            <input
              type="text"
              value={lastname}
              onChange={(e) => setLastname(e.target.value)}
            />
          </div>

          <div>
            Gender:
            {genderOptions.map((g, index) => (
              <label key={g.value} style={{ marginLeft: "10px" }}>
                <input
                  type="radio"
                  name="gender"
                  value={g.value}
                  onChange={(e) => setGender(e.target.value)}
                />
                {g.label}
              </label>
            ))}
          </div>

          <div>
            Hobbies:
            {hobbyOptions.map((h, index) => (
              <label key={h.value} style={{ marginLeft: "10px" }}>
                <input
                  type="checkbox"
                  id={h.value}
                  name="hobbies"
                  value={h.value}
                  ref={(el) => (hobbyRef.current[index] = el)}
                  onChange={onHobbiesToggle}
                />
                {h.label}
              </label>
            ))}
          </div>

          <div>
            Apply Role:
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">-- Select Role --</option>
              {roleOptions.map((r) => (
                <option key={r.value} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" style={{ marginTop: "10px" }}>
            Submit
          </button>
        </form>
      ) : (
        // --- Submission view ---
        <div>
          <h3>Submitted Information</h3>
          <p>Username: {username}</p>
          <p>Firstname: {firstname}</p>
          <p>Lastname: {lastname}</p>
          <p>Gender: {gender}</p>
          <p>Hobbies: {hobbies.join(", ")}</p>
          <p>Role: {role}</p>

          <button onClick={handleBack} style={{ marginTop: "10px" }}>
            Back to Form
          </button>
        </div>
      )}
    </div>
  );
}

export default App
