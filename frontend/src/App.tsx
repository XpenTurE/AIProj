import './App.css'
import SignupForm from './components/Pages/Signup'
import LoginForm from './components/Pages/Login'
import {BrowserRouter as Router,Route,Routes} from "react-router-dom"
import Home from './components/Pages/Home'
import Dashboard from './components/Pages/Dashboard'

function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Home/>}  />
        <Route path='/signup' element={<SignupForm/>}  />
        <Route path='/login' element={<LoginForm/>}  />
        <Route path='/Dashboard' element={<Dashboard/>}  />
      </Routes>
    </Router>
    </>
  )
}

export default App
