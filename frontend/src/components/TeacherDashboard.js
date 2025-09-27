import React, { useState, useEffect } from 'react';
import axios from 'axios';
import QuestionBoard from './QuestionBoard';
import FilterControls from './FilterControls';

function TeacherDashboard() {
    const [questions, setQuestions] = useState([]);
    const [filter, setFilter] = useState('all');
    const token = localStorage.getItem('auth-token');
    
    const fetchQuestions = () => {
        if (!token) return;
        axios.get('http://localhost:5000/api/questions', { headers: { 'x-auth-token': token } })
            .then(res => setQuestions(res.data));
    };

    useEffect(() => {
        fetchQuestions();
    }, [token]);

    const handleStatusChange = (id, newStatus) => {
        axios.patch(`http://localhost:5000/api/questions/update/${id}`, { status: newStatus }, { headers: { 'x-auth-token': token } })
            .then(() => fetchQuestions());
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this question?')) {
            axios.delete(`http://localhost:5000/api/questions/${id}`, { headers: { 'x-auth-token': token } })
                .then(() => fetchQuestions());
        }
    };

    const filteredQuestions = questions.filter(q => filter === 'all' || q.status === filter);

    return (
        <div>
            <h2>Teacher Dashboard</h2>
            <FilterControls currentFilter={filter} onFilterChange={setFilter} />
            <QuestionBoard
                questions={filteredQuestions}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
            />
        </div>
    );
}
export default TeacherDashboard;