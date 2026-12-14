# React Firebase Authentication

A responsive user authentication web application built with **React 18, TypeScript, and Firebase Authentication**. The project provides user registration and login functionality with form validation, centralized state management, and a responsive user interface.

## Features

- User registration with Firebase Authentication
- User login with email and password
- Form validation using Formik and Yup
- Centralized state management with Redux Toolkit
- Client-side routing with React Router DOM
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
git clone https://github.com/maryamjafari15/react-firebase-authentication.git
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

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Enable **Email/Password** authentication in the Authentication settings.
3. Copy your Firebase project configuration.
4. Update the configuration in:

```text
src/firebase/firebaseConfig.ts
```

Use your own Firebase project credentials.

### 5. Run the development server

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the development server         |
| `npm run build`   | Builds the application for production |
| `npm run preview` | Previews the production build         |

## Project Purpose

This project was developed as a practical exercise to implement authentication, form validation, state management, and routing in a React and TypeScript application.
