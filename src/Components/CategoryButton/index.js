import './index.css'

const CategoryButton = (props) => {
    const { eachCategory, selectedCategory, updateCategory } = props
    const {name, id} = eachCategory

    const onClickUpdateCategory = () => {
        updateCategory(eachCategory.id)
    }

    return (
        <li>
            <button
                className={selectedCategory === id ? 'selected-button' : 'un-selected-button'}
                onClick={onClickUpdateCategory}
            >
                {eachCategory.name}
            </button>
        </li>
    )
}

export default CategoryButton