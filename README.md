# ABC Med Buddy Frontend

![Homepage](./screenshots/screenshot.png)

## 📋 Overview
ABC Med Buddy Frontend is a modern, responsive single-page application (SPA) built with React.js for the ABC Med Buddy hospital management system. It provides an intuitive user interface for patients, doctors, and admins to interact with the backend API. Featuring seamless navigation, real-time updates, and engaging animations, it ensures a patient-centered experience while integrating securely with the Node.js/Express/MongoDB backend.

### Key Features
- **Responsive Design**: Mobile-first UI with Tailwind CSS for seamless access across devices.
- **User Authentication**: Secure login/register flows for patients, doctors, and admins using JWT.
- **Dashboard & Profiles**: Personalized views for appointments, doctor profiles, and department browsing.
- **Appointment Booking**: Interactive calendar and scheduling with availability checks.
- **Animations & UX**: Smooth transitions with Framer Motion for engaging interactions.
- **State Management**: Redux for global state handling (user auth, data fetching).
- **Component Library**: Reusable UI elements via shadcn/ui for consistency.
- **Routing**: Dynamic navigation with React Router for multi-page feel.

## 🛠 Tech Stack
- **Framework**: React.js (v18+)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons/UI**: Lucide React, shadcn/ui components
- **Build Tool**: Vite (or Create React App)
- **Other**: Axios for API calls, React Hook Form for forms

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- Yarn or npm
- Git

### Installation
1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/abc-medbuddy-frontend.git
   cd abc-medbuddy-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or yarn install
   ```

3. Set up environment variables:
   Create `.env` file in root (for API integration):
   ```
   VITE_API_URL=http://localhost:8000/api  # Backend URL
   VITE_JWT_SECRET=your_jwt_secret_here    # For dev (not needed in prod)
   ```

4. Run the development server:
   ```
   npm i
   npm run build
   npm run dev
   ```
   App runs on `http://localhost:5173`

### Backend Integration
- Ensure the [ABC Med Buddy Backend](https://github.com/AadityaUoHyd/abc-medbuddy-backend) is running on when 
``` 
npm i
npm start

```
 `http://localhost:8000`.
- Test auth flows: Default admin login `admin@abcmedbuddy.com` / `Admin#123`.

## 📁 Project Structure
```
abc-medbuddy-frontend/
├── public/          # Static assets (images, favicon)
├── src/
│   ├── components/  # Reusable UI (Layout, Button, Card)
│   ├── pages/       # Route-based pages (Home, Login, Appointments)
│   ├── store/       # Redux slices (user, appointments)
│   ├── utils/       # Helpers (api.js, createPageUrl.js)
│   ├── App.jsx      # Root component & routing
│   └── main.jsx     # Entry point
├── .env             # Environment vars
├── vite.config.js   # Build config (if using Vite)
├── tailwind.config.js # Tailwind setup
└── package.json
```

## 🔒 Security
- **Client-Side Auth**: JWT tokens stored securely (HttpOnly cookies or localStorage with caveats—use secure practices).
- **API Calls**: Axios interceptors for auth headers and error handling.
- **Input Validation**: Form libraries like React Hook Form with Zod schema validation.
- **CORS**: Handled backend-side; frontend proxies dev requests.
- **Best Practices**: No sensitive data in bundles; use environment vars for API keys.


## 📈 Deployment
- **Vercel/Netlify**: Connect Git repo, ensure keeping .env file
- **Build & Deploy**:
  ```bash
  npm run build  # Generates `dist/` folder
  # Deploy `dist/` to hosting platform
  ```


## 🤝 Contributing
1. Fork the repo.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit changes (`git commit -m 'Add amazing feature'`).
4. Push to branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

### Guidelines
- Follow ESLint/Prettier (run `npm run lint` before commit).
- Add tests for new components/features.
- Update docs/README for user-facing changes.
- Ensure responsive design and accessibility (ARIA labels).


---
