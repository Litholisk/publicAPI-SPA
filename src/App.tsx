import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.tsx'
import Navbar from './components/Navbar.tsx'
import HomePage from './pages/HomePage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import RecipesPage from './pages/RecipesPage.tsx'
import SignupPage from './pages/SignupPage.tsx'

function App() {
  return(
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/recipes" element={<RecipesPage/>} />
        <Route path="/kitchen" element={<h1>My Kitchen Page</h1>} />
        <Route path="/favorites" element={<h1>Favorites Page</h1>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/signup" element={<SignupPage/>}/>
        <Route path="/recommendations" element={<h1>Recipe Recommendations</h1>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
