import './App.css'

function App() {
  let studentName: string = "Cariño, Toby Chance G."
  let course: string = "Information Technology"
  const isEnrolled: boolean = true
  const subjects = ["Ethics", "Database Management", "Networking", "Programming"]

  return (
    <>
      <h1>{studentName}</h1>
      <h3>{course}</h3>
      <p>{isEnrolled ? "This student is enrolled." : "This student is not enrolled."}</p>
      <ul>
        {subjects.map((subject, index) => (
          <li key={index}>{subject}</li>
        ))}
      </ul>
    </>
  )
}

export default App
