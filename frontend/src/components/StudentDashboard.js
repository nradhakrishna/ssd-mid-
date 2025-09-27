import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QuestionForm from './QuestionForm';

function StudentDashboard() {
    const [myQuestions, setMyQuestions] = useState([]);
    const token = localStorage.getItem('auth-token');

    const fetchMyQuestions = () => {
        if (!token) return;
        axios.get('http://localhost:5000/api/questions', {
            headers: { 'x-auth-token': token }
        }).then(res => setMyQuestions(res.data));
    };

    useEffect(() => {
        fetchMyQuestions();
    }, [token]);

    const handleQuestionSubmit = (text) => {
        axios.post('http://localhost:5000/api/questions/add', { text }, {
            headers: { 'x-auth-token': token }
        }).then(() => fetchMyQuestions());
    };

    return (
        <div>
            <h2>Student Dashboard</h2>
            <QuestionForm onQuestionSubmit={handleQuestionSubmit} />
            <h3>My Questions</h3>
            <div className="question-board">
                 {myQuestions.map(q => (
                    <div key={q._id} className={`question-note ${q.status}`}>
                        <p className="question-text">{q.text}</p>
                        <div className="question-meta">
                           <span>Status: <strong>{q.status}</strong></span>
                           <span>{new Date(q.createdAt).toLocaleString()}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default StudentDashboard;