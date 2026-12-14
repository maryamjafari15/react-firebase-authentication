# React Firebase Authentication

A responsive user authentication web application built with React and TypeScript. The project provides user registration and login functionality using Firebase Authentication, with form validation and centralized state management.

## Features

- User registration with Firebase Authentication
- User login with email and password
- Form validation using Formik and Yup
- Centralized state management with Redux Toolkit
- Client-side routing with React Router
- Responsive user interface
- Type-safe development with TypeScript

## Tech Stack

| Technology              | Purpose                       |
| ----------------------- | ----------------------------- |
| React 18                | Building the user interface   |
| TypeScript              | Static typing                 |
| Tailwind CSS 4          | Styling and responsive design |
| Redux Toolkit           | State management              |
| React Redux             | Connecting Redux to React     |
| Firebase Authentication | User authentication           |
| Formik                  | Form management               |
| Yup                     | Form validation               |
| React Router DOM        | Application routing           |
| Vite                    | Development and build tool    |

## Project Structure

```text
src/
├── Redux/
│   ├── authSlice.ts
│   ├── reduxHooks.ts
│   └── store.ts
├── components/
│   └── PageNotFound.tsx
├── firebase/
│   └── firebaseConfig.ts
├── pages/
│   ├── Home.tsx
│   ├── Login.tsx
│   └── Signup.tsx
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/react-firebase-authentication.git
```

### 2. Navigate to the project directory

```bash
cd react-firebase-authentication
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure Firebase

Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).

Enable Email/Password authentication in the Firebase Authentication settings.

Then configure your Firebase project credentials in:

```text
src/firebase/firebaseConfig.ts
```

Replace the existing configuration with your own Firebase project configuration.

### 5. Run the development server

```bash
npm run dev
```

Open the application in your browser at:

```text
http://localhost:5173
```

## Available Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build the application for production |
| `npm run lint`    | Run ESLint                           |
| `npm run preview` | Preview the production build         |

## Purpose

This project was developed as part of a technical interview assignment to practice building a React application with user authentication, form validation, routing, and state management.
