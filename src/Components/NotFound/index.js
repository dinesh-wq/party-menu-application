import './index.css'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
    const navigate = useNavigate()
    const navigateToMenu = () => {
        navigate('/', {replace: true})
    }
    return (
        <div className="not-found-container">
            <h1 className="main-heading">404</h1>
            <h3>Page Not Found</h3>
            <p>The page you are looking for does not exist or has been moved.</p>
            <button className="menu-button" onClick={navigateToMenu}>Back to Menu</button>
        </div>
    )
}

export default NotFound