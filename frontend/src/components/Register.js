import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student'); // Default role
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await axios.post('http://localhost:5000/api/users/register', {
                username,
                password,
                role
            });
            // On successful registration, redirect to login page
            navigate('/login');
        } catch (err) {
            if (err.response && err.response.data.msg) {
                setError(err.response.data.msg);
            } else {
                setError("Registration failed. Please try again.");
            }
        }
    };

    return (
        <div className="auth-form">
            <h2>Sign Up</h2>
            {error && <p className="error-message">{error}</p>}
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    required
                    onChange={e => setUsername(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password (min 6 characters)"
                    required
                    onChange={e => setPassword(e.target.value)}
                />
                <div className="role-selector">
                    <label>
                        <input
                            type="radio"
                            value="student"
                            checked={role === 'student'}
                            onChange={e => setRole(e.target.value)}
                        />
                        Student
                    </label>
                    <label>
                        <input
                            type="radio"
                            value="teacher"
                            checked={role === 'teacher'}
                            onChange={e => setRole(e.target.value)}
                        />
                        Teacher
                    </label>
                </div>
                <button type="submit">Sign Up</button>
            </form>
            <p>
                Already have an account? <Link to="/login">Log In</Link>
            </p>
        </div>
    );
}

export default Register;