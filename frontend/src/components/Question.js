import React from 'react';

function Question({ question, onStatusChange, onDelete }) {
    const { _id, text, status, createdAt } = question;

    const handleStatusChange = (newStatus) => {
        onStatusChange(_id, newStatus);
    };

    return (
        <div className={`question-note ${status}`}>
            <p className="question-text">{text}</p>
            <div className="question-meta">
                <span>{new Date(createdAt).toLocaleString()}</span>
            </div>
            <div className="question-actions">
                <button onClick={() => handleStatusChange('answered')}>Answered</button>
                <button onClick={() => handleStatusChange('important')}>Important</button>
                <button onClick={() => handleStatusChange('unanswered')}>Unanswered</button>
                <button className="btn-delete" onClick={() => onDelete(_id)}>Delete</button>
            </div>
        </div>
    );
}

export default Question;