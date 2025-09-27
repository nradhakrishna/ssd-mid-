const router = require('express').Router();
let Question = require('../models/question.model');
const { auth, isTeacher } = require('../middleware/auth');

// GET: Fetch questions (role-based)
router.get('/', auth, async (req, res) => {
    try {
        let questions;
        if (req.user.role === 'teacher') {
            // Teacher gets all questions
            questions = await Question.find().sort({ createdAt: -1 });
        } else {
            // Student gets only their own questions
            questions = await Question.find({ user: req.user.id }).sort({ createdAt: -1 });
        }
        res.json(questions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Add a new question (students only)
router.post('/add', auth, (req, res) => {
    const { text, author } = req.body;
    const user = req.user.id; // Get user ID from verified token

    const newQuestion = new Question({ text, author, user });

    newQuestion.save()
        .then(() => res.json('Question added!'))
        .catch(err => res.status(400).json('Error: ' + err));
});

// PATCH: Update a question's status (teachers only)
router.patch('/update/:id', auth, isTeacher, (req, res) => {
    Question.findById(req.params.id)
        .then(question => {
            if (!question) return res.status(404).json('Error: Question not found.');
            question.status = req.body.status;
            question.save()
                .then(() => res.json('Question status updated!'))
                .catch(err => res.status(400).json('Error: ' + err));
        })
        .catch(err => res.status(400).json('Error: ' + err));
});

// DELETE: Delete a question by ID (teachers only)
router.delete('/:id', auth, isTeacher, (req, res) => {
    Question.findByIdAndDelete(req.params.id)
        .then(() => res.json('Question deleted.'))
        .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;