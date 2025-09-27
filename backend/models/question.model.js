const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const questionSchema = new Schema({
    text: { type: String, required: true, trim: true },
    author: { type: String, required: false, trim: true, default: 'Anonymous' },
    status: { type: String, required: true, enum: ['unanswered', 'answered', 'important'], default: 'unanswered' },
    // --- ADD THIS LINE ---
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, {
    timestamps: true,
});

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;