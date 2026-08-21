import { createBrowserRouter } from 'react-router';
import Login from './features/auth/pages/Login';
import Register from './features/auth/pages/Register';
import Home from './features/interview/pages/Home';
import Protected from './features/auth/components/Protected';
import Guest from './features/auth/components/Guest';
import Interview from "./features/interview/pages/Interview";

export const router = createBrowserRouter([
  // Guest Routes (Sirf non-logged in users ke liye)
  {
    element: <Guest />,
    children: [
      {
        path: '/login',
        element: <Login />,
      },
      {
        path: '/register',
        element: <Register />,
      },
    ],
  },

  // Protected Routes (Sirf logged-in users ke liye)
  {
    element: <Protected />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      // Baaki protected routes...
      {
              path:"/interview/:interviewId",
              element: <Interview />
     }
    ],
  },
]);