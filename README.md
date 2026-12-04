# Smart Finance
### Smart Financial Reminder and Payment Management System

## 1. Project Introduction

Smart Finance is an AI-powered financial management application designed to help users manage their financial commitments, track payments, monitor expenses, and make better financial decisions.

The system provides an organized platform to manage payment schedules, receive reminders, view financial reports, and get personalized financial insights using Artificial Intelligence.

It integrates a React frontend, Node.js backend, MongoDB database, and Google Gemini AI to provide an intelligent and user-friendly financial management experience.

## 2. Project Objectives

- To simplify personal financial management.
- To maintain and track financial payment records.
- To provide reminders for upcoming and overdue payments.
- To monitor monthly financial activities.
- To generate financial reports and summaries.
- To provide AI-based financial recommendations.
- To predict future expenses based on available financial records.
- To improve financial awareness and decision-making.

## 3. Features

### User Management
- User Registration
- Secure Login
- JWT-based Authentication

### Payment Management
- Add new payment records.
- Edit existing payment details.
- Delete payment records.
- Mark payments as paid.
- Track pending and overdue payments.

### Financial Dashboard
- Payment Summary
- Upcoming Payments
- Payment History
- Payment Calendar
- Monthly Financial Report

### Smart Financial Analysis
- Expense Prediction
- Financial Analysis
- Spending Insights
- AI-based Financial Recommendations

### AI Chatbot
- Provides answers to financial queries.
- Offers general financial guidance.
- Helps users understand their financial activities.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Web page structure |
| CSS | Styling and design |
| JavaScript | Application functionality |
| React.js | Frontend development |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Database management |
| JWT | User authentication |
| Google Gemini AI | AI recommendations and chatbot |
| VS Code | Development environment |
| Git & GitHub | Version control and project sharing |

## 5. System Architecture

The application follows a client-server architecture.

**Frontend:**
React.js provides the user interface and communicates with the backend through API requests.

**Backend:**
Node.js and Express.js handle authentication, payment management, financial analysis, and AI-related requests.

**Database:**
MongoDB Atlas stores user information and payment records.

**Artificial Intelligence:**
Google Gemini AI provides financial recommendations and chatbot responses.

### Architecture Flow

User  
↓  
React.js Frontend  
↓  
Node.js + Express.js Backend  
↓  
MongoDB Atlas Database  
↓  
Google Gemini AI Services

## 6. Installation Instructions

### Prerequisites

Install the following software:

- Node.js
- Visual Studio Code
- Git
- MongoDB Atlas account

### Step 1: Clone the Repository

```bash
git clone https://github.com/juliarose13273-spec/Smart-Finance.git
```

### Step 2: Open the Project

```bash
cd Smart-Finance
```

Open the project folder in Visual Studio Code.

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

These may include:
- MongoDB connection string
- JWT secret
- Gemini API key
- Backend port

Use the exact variable names expected by the backend source code.

### Step 4: Start the Backend

Run the appropriate start command defined in the backend `package.json` scripts, such as:

```bash
npm run dev
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### Step 6: Start the Frontend

```bash
npm run dev
```

Open the local URL displayed in the terminal to access the application.

## 7. Screenshots

Screenshots of the application can be added here.

Suggested screenshots:

1. Login Page
2. Registration Page
3. Dashboard
4. Payment Management
5. Payment Calendar
6. Financial Report
7. AI Recommendations
8. AI Chatbot

Example:

```markdown
![Dashboard](screenshots/dashboard.png)
```

Create a `screenshots` folder in the project and add the corresponding images.

## 8. Future Enhancements

- Support for small business financial management.
- Advanced machine learning-based expense prediction.
- Improved financial data analysis.
- Enhanced personalized financial recommendations.
- Integration with additional financial data sources.
- Advanced privacy and data protection mechanisms.
- Real-world testing and performance improvements.

## 9. Project Information

**Project Name:** Smart Finance  
**Project Type:** AI-Powered Financial Management System  
**Frontend:** React.js  
**Backend:** Node.js and Express.js  
**Database:** MongoDB Atlas  
**AI Integration:** Google Gemini AI  

## 10. Conclusion

Smart Finance aims to make personal financial management easier, smarter, and more organized. By combining financial tracking, payment reminders, expense analysis, and AI-powered recommendations, the application helps users understand their financial activities and make informed financial decisions.

---

**Developed as an Academic Project.**
