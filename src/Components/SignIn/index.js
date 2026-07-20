import './index.css';
import {useState} from 'react';
import {Navigate, useNavigate} from 'react-router-dom';
import Cookies from 'js-cookie';

const SignIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    const jwt_token = Cookies.get('jwt_token');
    if (jwt_token !== undefined) {
        return <Navigate to="/" replace />;
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch('https://serverless-api-teal.vercel.app/api/auth/signin', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({email, password}),
        })
        const data = await response.json();
        if (response.ok) {
            Cookies.set('jwt_token', data.data.token, {expires: 7});
            navigate('/');
        } else {
            console.error(data.message);
            setErrorMessage(data.message);
        }
    };

    return (
        <div className="login-container">
            <div className="login-form-container">
                <div className="login-header-container">
                    <img src="https://png.pngtree.com/png-clipart/20190904/original/pngtree-white-plate-and-fork-png-image_4501108.jpg" alt="plate" className="login-image" />
                    <h1>Party Menu</h1>
                    <p>Sign in to explore our delicious menu</p>
                </div>
                <p className="error-message">{errorMessage}</p>
                <form className="login-form" onSubmit={handleSubmit}>
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" id="email" name="email" placeholder="Enter your email" className="form-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter your password" className="form-input" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    <button type="submit" className="submit-button">Sign In</button>
                    
                </form> 
            </div>
        </div>
    );
}

export default SignIn;