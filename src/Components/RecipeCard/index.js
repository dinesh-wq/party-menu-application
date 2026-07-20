import './index.css'
import { useNavigate } from 'react-router-dom'

const RecipeCard = (props) => {
    const { recipe } = props
    const { category, name, image, description, servings, isVeg} = recipe
    const navigate = useNavigate()

    const onClickNavigateToRecipeDetails = () => {
        navigate(`/menu/${recipe.id}`)
    }


    return (
        <li className="recipe-card">
            <button className="recipe-card-button" onClick={onClickNavigateToRecipeDetails}>
                <div className="recipe-image-container" style={{ backgroundImage: `url(${image})` }} className="recipe-image-container">
                    <p className={isVeg ? 'veg-text' : 'non-veg-text'}>
                        {isVeg ? 'Veg' : 'Non-Veg'}
                    </p>
                </div>
                <div className="recipe-details">
                    <h3 className="recipe-type">{category}</h3>
                    <h4>{name}</h4>
                    <p className="recipe-description">{description}</p>
                    <p className="recipe-description">{servings}</p>
                </div>
            </button>
        </li>
    )
}

export default RecipeCard