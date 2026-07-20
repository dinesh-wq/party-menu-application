import './App.css';
import {BrowserRouter, Routes, Route} from 'react-router-dom';

import ProtectedRoute from './Components/ProtectedRoute';
import SignIn from './Components/SignIn';
import Home from './Components/Home';
import RecipeDetails from './Components/RecipeDetails';
import SavedRecipes from './Components/SavedRecipes'
import NotFound from './Components/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signin" element={<SignIn />} />
        <Route path="/" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />
        <Route path="/menu/:id" element={
          <ProtectedRoute>
            <RecipeDetails />
          </ProtectedRoute>
        } />
        <Route path="/saved-recipes" element={
          <ProtectedRoute>
            <SavedRecipes />
          </ProtectedRoute>
        } />
        <Route path="*" element={<NotFound />} />
        

      </Routes>
      
      
      
    </BrowserRouter>
  );
}

export default App;
