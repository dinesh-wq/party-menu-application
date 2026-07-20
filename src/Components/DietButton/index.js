import './index.css'

const DietButton = (props) => {
    const { eachDiet, selectedDiet, updateDiet } = props
    const {name, id} = eachDiet

    const onClickUpdateDiet = () => {
        updateDiet(eachDiet.id)
    }

    return (
        <li>
            <button
                className={selectedDiet === id ? 'selected-button' : 'un-selected-button'}
                onClick={onClickUpdateDiet}
            >
                {eachDiet.name}
            </button>
        </li>
    )
}

export default DietButton  