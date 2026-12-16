import { Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.tsx'
import GuestRoute from './components/GuestRoute.tsx'
import Navbar from './components/Navbar.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import FavoritesPage from './pages/FavoritesPage.tsx'
import HomePage from './pages/HomePage.tsx'
import KitchenPage from './pages/KitchenPage.tsx'
import LoginPage from './pages/LoginPage.tsx'
import NotFoundPage from './pages/NotFoundPage.tsx'
import RecipesPage from './pages/RecipesPage.tsx'
import SignupPage from './pages/SignupPage.tsx'
import KitchenPage from './pages/KitchenPage.tsx';
import FavoritesPage from './pages/FavoritesPage.tsx'

function App() {
  return(
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/recipes" element={<RecipesPage />} />
        <Route path="/kitchen" element={<ProtectedRoute><KitchenPage/></ProtectedRoute>} />
        <Route path="/recipes" element={<RecipesPage/>} />
        <Route path="/favorites" element={<ProtectedRoute><FavoritesPage/></ProtectedRoute>} />
        <Route path="/login" element={<GuestRoute><LoginPage/></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignupPage/></GuestRoute>}/>
        <Route path="/recommendations" element={<ProtectedRoute><h1>Recipe Recommendations</h1></ProtectedRoute>}/>
        <Route path="/*" element={<NotFoundPage/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
