import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import SharedLayout from './components/SharedLayout'
import './App.css'

function App() {
  return (
    <>
    <Routes>
      <Route path='/' element={<SharedLayout />}>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/projects' element={<Projects />} />
        <Route path='/contact' element={<Contact />} />
      </Route>
    </Routes>
    </>
  )
}

export default App
