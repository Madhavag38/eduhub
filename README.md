# 🎓 EduHub - Complete Course Management Platform

A full-featured course management platform where students can discover, purchase, and learn from courses, while admins can create and manage course content. Built with modern web technologies.

## ✨ Features

### 👨‍🎓 For Students
- **User Authentication** - Secure signup and login with JWT tokens
- **Browse Courses** - Search and filter courses by price and categories
- **Course Details** - View complete course information including curriculum
- **Purchase Courses** - Mock payment system for testing
- **Wishlist** - Save favorite courses for later purchase
- **My Courses** - Access all purchased courses in one place
- **Dark Mode** - Toggle between light and dark themes

### 👨‍💼 For Admins
- **Admin Authentication** - Separate admin portal with secure login
- **Dashboard** - Overview of courses and statistics
- **Create Courses** - Add new courses with title, description, price, and images
- **Edit Courses** - Update existing course information
- **Manage Content** - Full CRUD operations for courses

### 🎯 Additional Features
- **Email Notifications** - Automatic purchase confirmation emails
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Validation** - Password strength indicators and email validation
- **Loading States** - Smooth loading animations
- **Toast Notifications** - Beautiful feedback messages

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **Zod** - Input validation
- **Nodemailer** - Email sending
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **React Router DOM** - Navigation
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **Framer Motion** - Animations

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn package manager
- Git

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone https://github.com/madhavag38/eduhub.git
cd eduhub
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your values (see configuration section)

# Start the backend server
npm start
The backend server will run at http://localhost:3000
# Open a new terminal, navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Update .env with your API URL

# Start the frontend development server
npm run dev
The frontend will run at http://localhost:5173

⚙️ Configuration
Backend Environment Variables (.env)
env
# MongoDB Connection
MONGO_URL=mongodb://localhost:27017/course_app

# JWT Secrets (change these to strong random strings)
USER_JWT_PASSWORD=your_super_secret_user_key_here
ADMIN_JWT_PASSWORD=your_super_secret_admin_key_here

# Server Configuration
PORT=3000

# Email Configuration (optional - for purchase confirmations)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
FRONTEND_URL=http://localhost:5173
Frontend Environment Variables (.env)
# API URL for backend
VITE_API_URL=http://localhost:3000/api/v1
📁 Project Structure
text
eduhub/
├── backend/
│   ├── database/
│   │   ├── db.js                 # Database connection & models
│   │   └── validation.js          # Zod validation schemas
│   ├── middleware/
│   │   ├── admin.js               # Admin authentication middleware
│   │   └── user.js                # User authentication middleware
│   ├── routes/
│   │   ├── admin.js               # Admin routes
│   │   ├── user.js                # User routes
│   │   ├── course.js              # Course routes
│   │   └── wishlist.js            # Wishlist routes
│   ├── services/
│   │   └── emailService.js        # Email notification service
│   ├── index.js                   # Backend entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx         # Navigation component
│   │   │   ├── CourseCard.jsx     # Course card component
│   │   │   ├── ProtectedRoute.jsx # Route protection
│   │   │   └── LoadingSpinner.jsx # Loading indicator
│   │   ├── pages/
│   │   │   ├── Home.jsx           # Landing page
│   │   │   ├── Courses.jsx        # Browse courses
│   │   │   ├── CourseDetails.jsx  # Course details
│   │   │   ├── MyCourses.jsx      # Purchased courses
│   │   │   ├── Wishlist.jsx       # Saved courses
│   │   │   ├── Signup.jsx         # User registration
│   │   │   ├── Signin.jsx         # User login
│   │   │   ├── AdminSignup.jsx    # Admin registration
│   │   │   ├── AdminSignin.jsx    # Admin login
│   │   │   ├── AdminDashboard.jsx # Admin dashboard
│   │   │   ├── CreateCourse.jsx   # Create new course
│   │   │   └── EditCourse.jsx     # Edit existing course
│   │   ├── contexts/
│   │   │   ├── AuthContext.jsx    # Authentication state
│   │   │   └── ThemeContext.jsx   # Dark mode state
│   │   ├── services/
│   │   │   ├── api.js             # API service layer
│   │   │   └── mockPayment.js     # Mock payment system
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── README.md
🎮 Usage Guide
For Students
1. Create Account

Visit /signup

Fill in your details with valid email and strong password

Password must contain uppercase, lowercase, and special character

2. Browse Courses

Go to /courses to see all available courses

Use search bar to find specific courses

Apply filters by price range

Sort by newest or price

3. Purchase Course

Click "Buy Now" on any course

Confirm purchase in the mock payment dialog

Course will appear in "My Courses"

4. Wishlist

Click the heart icon on any course to save for later

View saved courses in /wishlist

Remove items by clicking the heart again

5. Access Purchased Courses

Go to /my-courses to see all purchased courses

Click on any course to view details

For Admins
1. Create Admin Account

Visit /admin/signup

Create admin account with valid credentials

2. Create Course

Go to /admin/create-course

Fill in course title, description, price, and image URL

Click "Create Course"

3. Manage Courses

View all your courses at /admin/dashboard

Edit any course by clicking the edit button

Courses appear immediately for students

🔒 Security Features
Password Hashing - All passwords are hashed using bcrypt

JWT Authentication - Secure token-based authentication

Input Validation - Zod validation on all inputs

Protected Routes - Authenticated-only access to sensitive pages

CORS Enabled - Secure cross-origin requests

Environment Variables - Sensitive data stored in .env files

🧪 Testing
Test Credentials
Student Account:

Email: student@example.com

Password: StrongP@ss123

Admin Account:

Email: admin@example.com

Password: Admin@123

Mock Payment Testing
Click "Buy Now" on any course

Confirm the purchase dialog

Payment is simulated (no real money)

📧 Email Notifications
The system sends purchase confirmation emails when:

A user purchases a course

Email configuration is properly set up

To enable emails:

Set up Gmail App Password

Configure EMAIL_USER and EMAIL_PASSWORD in .env

Uncomment email service in purchase route

🎨 Dark Mode
Toggle dark mode using the moon/sun icon in the navbar. The preference is saved in localStorage.

🐛 Troubleshooting
Common Issues
MongoDB Connection Error

Ensure MongoDB is running: net start MongoDB (Windows) or mongod (Mac/Linux)

Check MONGO_URL in .env file

Backend Won't Start

Check if port 3000 is available

Verify all dependencies are installed: npm install

Check for syntax errors in console

Frontend Can't Connect to Backend

Ensure backend is running on port 3000

Check VITE_API_URL in frontend .env file

Check CORS settings in backend

Signup/Login Issues

Email must be valid format (name@domain.com)

Password must have 8+ chars, uppercase, lowercase, special character

🚀 Deployment
Deploy Backend (Render.com)
Push code to GitHub

Create new Web Service on Render

Connect repository

Set environment variables

Build command: npm install

Start command: node index.js

Deploy Frontend (Vercel)
Push code to GitHub

Import project to Vercel

Set environment variables

Deploy

🤝 Contributing
Fork the repository

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add some AmazingFeature')

Push to branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License.

text
MIT License

Copyright (c) 2026 Madhav Agrawal

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
📞 Contact
Madhav Agrawal - @madhavag38

Project Link: https://github.com/Madhavag38/eduhub