# Class-Based Question System

## Overview
The application has been updated to implement a class-based system where:
- Teachers create classes with unique usernames and subjects, generating a 6-character class code
- Students join classes using the class code to post and view questions
- All questions are now associated with specific classes

## New Features

### Backend Changes

#### New Models
- **Class Model** (`class.model.js`): 
  - Contains class information (name, subject, unique code, teacher, students)
  - Auto-generates 6-character alphanumeric class codes
  - Tracks active/inactive status

#### Updated Models
- **User Model**: Added `classId` field to associate users with classes
- **Question Model**: Added `classId` field to associate questions with classes

#### New Routes (`/api/classes`)
- `POST /create` - Teachers create new classes
- `POST /join` - Students join classes using class codes
- `GET /my-class` - Get current user's class information
- `GET /all` - Teachers view all their classes
- `PATCH /deactivate/:id` - Teachers deactivate classes
- `DELETE /leave` - Students leave classes

#### Updated Routes
- **Questions**: Now class-based - users can only see questions from their class
- **Authentication**: Updated to use `auth-token` header consistently

### Frontend Changes

#### New Components
- **CreateClass**: Form for teachers to create new classes
- **JoinClass**: Form for students to join classes using codes

#### Updated Components
- **TeacherDashboard**: 
  - Shows class creation interface for teachers without classes
  - Displays class information (name, subject, code, student count)
  - Only shows questions from the teacher's class
- **StudentDashboard**:
  - Shows class joining interface for students without classes
  - Displays class information and all questions from the class
  - Students can see questions from all classmates

#### Updated Styling
- Added comprehensive CSS for class management interfaces
- Beautiful class information display
- Form styling for class creation and joining

## How It Works

### For Teachers:
1. Register/Login as a teacher
2. Create a class by providing class name and subject
3. Receive a unique 6-character class code
4. Share the class code with students
5. View and manage questions from students in their class

### For Students:
1. Register/Login as a student
2. Join a class using the class code provided by teacher
3. Post questions and view questions from all classmates
4. See question status updates from the teacher

## Database Schema

### Classes Collection
```javascript
{
  className: String,
  subject: String,
  classCode: String (unique, 6 chars),
  teacher: ObjectId (ref: User),
  students: [ObjectId] (ref: User),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Updated User Schema
```javascript
{
  username: String,
  password: String,
  role: String (student/teacher),
  classId: ObjectId (ref: Class), // NEW
  createdAt: Date,
  updatedAt: Date
}
```

### Updated Question Schema
```javascript
{
  text: String,
  author: String,
  status: String,
  user: ObjectId (ref: User),
  classId: ObjectId (ref: Class), // NEW
  createdAt: Date,
  updatedAt: Date
}
```

## API Endpoints

### Class Management
- `POST /api/classes/create` - Create class (teachers only)
- `POST /api/classes/join` - Join class (students only)
- `GET /api/classes/my-class` - Get user's class info
- `GET /api/classes/all` - Get all teacher's classes
- `PATCH /api/classes/deactivate/:id` - Deactivate class
- `DELETE /api/classes/leave` - Leave class

### Questions (Updated)
- `GET /api/questions` - Get class questions
- `POST /api/questions/add` - Add question to class
- `PATCH /api/questions/update/:id` - Update question status
- `DELETE /api/questions/:id` - Delete question

## Security Features
- Teachers can only manage questions from their own classes
- Students can only post questions to their joined class
- Class codes are unique and auto-generated
- Proper authentication and authorization for all endpoints

## Installation & Setup
1. Install dependencies: `npm install` (both backend and frontend)
2. Start MongoDB
3. Set up environment variables (MONGO_URI, JWT_SECRET)
4. Start backend: `npm start` (port 5000)
5. Start frontend: `npm start` (port 3000)

The system is now ready for teachers to create classes and students to join them using the unique class codes!


