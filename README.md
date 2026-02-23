# QuoteQuiz - Frontend (React + TypeScript)

Interactive web application for playing the C# & .NET Quotes Quiz game.

## Tech Stack

- React 18
- TypeScript
- Vite (Build tool)
- React Router (Navigation)
- Axios (HTTP client)
- Tailwind CSS (Styling)
- Context API (State management)

## Features

### User Features
- **Registration** - Create account with name and email
- **Login** - Email-based authentication
- **Quiz Game:**
  - Binary Mode (Yes/No questions)
  - Multiple Choice (3 authors to choose from)
- **Game History** - View all past games with results
- **Settings** - Switch between game modes
- **Responsive Design** - Works on desktop and mobile

### Admin Features
- **User Management** - View, Edit, Disable/Activate, Delete users
- **Quote Management** - Create, Edit, Delete quotes

## Project Structure
```
src/
├── components/      # Reusable components (Navbar)
├── context/         # Global state (AppContext)
├── pages/          # Page components
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── QuizPage.tsx
│   ├── GameHistoryPage.tsx
│   ├── SettingsPage.tsx
│   ├── UsersManagementPage.tsx
│   └── QuotesManagementPage.tsx
├── services/       # API client (axios)
├── types/          # TypeScript interfaces
└── utils/          # Helper functions
```

## Getting Started

### Prerequisites

- Node.js 18+ - [Download](https://nodejs.org/)


## How to Play

### First Time User
1. Open localhost
2. Click "Register"
3. Enter your name and email
4. Start playing!

### Returning User
1. Open localhost
2. Click "Login"
3. Enter your email
4. Continue where you left off

### Playing the Quiz
1. **Binary Mode:** Read the quote, decide if the shown author is correct (Yes/No)
2. **Multiple Choice:** Read the quote, choose the correct author from 3 options
3. See immediate feedback (Correct/Wrong + correct answer)
4. Click "Next Question" to continue

### Switching Modes
1. Navbar → Settings
2. Select Binary or Multiple Choice
3. Save Settings
4. Same quote will reload in new format!

### Viewing History
1. Navbar → History
2. See all your past games
3. Review which questions you got right/wrong

### Admin Panel
1. Navbar → Users (manage users)
2. Navbar → Quotes (manage quotes)
3. Full CRUD operations available

## Pages Overview

- **HomePage** - Welcome screen with Login/Register options
- **LoginPage** - Email-based login
- **RegisterPage** - New user registration
- **QuizPage** - Main quiz game interface
- **GameHistoryPage** - Table of all past games
- **SettingsPage** - Game mode selection
- **UsersManagementPage** - Admin panel for users
- **QuotesManagementPage** - Admin panel for quotes