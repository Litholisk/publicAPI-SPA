import {Routes, Route} from 'react-router-dom'
import HomePage from './pages/HomePage.tsx'
import Navbar from './components/Navbar.tsx'
import Footer from './components/Footer.tsx'
import LoginPage from './pages/LoginPage.tsx'
import SignupPage from './pages/SignupPage.tsx'
import ProtectedRoute from './components/ProtectedRoute.tsx'
import GuestRoute from './components/GuestRoute.tsx';
import KitchenPage from './pages/KitchenPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';


function App() {
  return(
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/recipes" element={<h1>Recipes Page</h1>} />
        <Route path="/kitchen" element={<ProtectedRoute><KitchenPage/></ProtectedRoute>} />
        <Route path="/favorites" element={<ProtectedRoute><h1>Favorites Page</h1></ProtectedRoute>} />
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
