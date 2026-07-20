import './index.css'
import { useNavigate } from 'react-router-dom'

const SavedRecipe = (props) => {
    const { recipe, removeRecipe } = props
    const { id, category, name, image, description, servings, isVeg} = recipe
    const navigate = useNavigate()

    const onClickNavigateToRecipeDetails = () => {
        navigate(`/menu/${recipe.id}`)
    }

    const onClickRemoveRecipe = () => {
        removeRecipe(id)
    }


    return (
        <li className="recipe-card">
            <div className="recipe-image-container" style={{ backgroundImage: `url(${image})` }} >
                    <p className={isVeg ? 'veg-text' : 'non-veg-text'}>
                        {isVeg ? 'Veg' : 'Non-Veg'}
                    </p>
                </div>
                <div className="recipe-details">
                    <h3 className="recipe-type">{category}</h3>
                    <h4>{name}</h4>
                    <p className="recipe-description">{description}</p>
                    <p className="recipe-description">{servings}</p>
                    <button type="button" className='remove-button' onClick={onClickRemoveRecipe}>Remove</button>
                </div>
        </li>
    )
}

export default SavedRecipe