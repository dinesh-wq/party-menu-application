import './index.css'
import {useNavigate, Link} from 'react-router-dom'
import {useState} from 'react'
import SavedRecipe from '../SavedRecipe'

const SavedRecipes = () => {
    const navigate = useNavigate()

    const navigateToMenu = () => {
        navigate('/', {replace: true})
    }
    

    const [savedRecipes, setSavedRecipes] = useState(() => {
        const recipes = []

        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i)
            const item = localStorage.getItem(key)

            if (!item) continue

            try {
                const parsed = JSON.parse(item)
                if (parsed && parsed.id && parsed.name) {
                    recipes.push(parsed)
                }
            } catch (e) {
                console.log(e.message)
            }
        }

        return recipes
    })

    const removeRecipe = id => {
        localStorage.removeItem(id);
        setSavedRecipes(prev =>
            prev.filter(recipe => recipe.id !== id)
        );
    };

    const Header = () => {
        return (
            <nav className="saved-recipes-header-container">
                <div className="saved-recipes-description-container">
                    <h1>Saved Recipes</h1>
                    <p>{savedRecipes.length} recipes saved</p>
                    <Link to='/' className='browseMenuText'>Browse the menu</Link>
                </div>
                <button className="menu-button" onClick={navigateToMenu}>Back to Menu</button>
            </nav>
        )
    }

    const emptySavedRecipes = () => {
        return (
            <div>
                <p>No saved recipes yet.</p>
            </div>
        )
    }

    return (
        <div className="saved-recipes-main-container">
            <Header />
            <ul className="saved-recipes-container">
                {
                    savedRecipes.map(recipe => <SavedRecipe key={recipe.id} recipe={recipe} removeRecipe={removeRecipe} />)
                }
            </ul>
        </div>
    )
}

export default SavedRecipes