
import './App.css'

function App() {

  return (
    <>
      <div className="main">
        <h1>Online vagy Offline állapot:</h1>
        <h2>{navigator.onLine ? 'Online' : 'Offline'}</h2>
      </div>
    </>
  )
}

export default App