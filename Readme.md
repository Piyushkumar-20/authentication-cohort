# Authentication App

A simple authentication app built with **vanilla JavaScript**, **Tailwind CSS**, and **FreeAPI**.

## Features
- ✅ User Registration & Login
- ✅ User Profile with avatar, email, role
- ✅ Logout functionality
- ✅ Token-based session management (localStorage)
- ✅ Error handling & loading states

## Tech
- Frontend: Vanilla JS (ES6 Modules)
- Styling: Tailwind CSS
- API: FreeAPI Authentication Module

## Setup
```bash
npm install
npm run dev
```

## API Used
- **POST** `/api/v1/users/register` - Register new user
- **POST** `/api/v1/users/login` - Login user
- **GET** `/api/v1/users/current-user` - Fetch current user
- **POST** `/api/v1/users/logout` - Logout user

All endpoints on `https://api.freeapi.app`

## Project Files
- `index.html` - Forms (register, login, profile)
- `main.js` - Event handlers & app logic
- `src/api.js` - API functions
- `src/utils.js` - UI helpers & validation
