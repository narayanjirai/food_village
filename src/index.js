import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ContactCompoment from "./Contact";
import AboutComponet from "./About";
import BodyComponent from './Body';
import RestaurantMenuDetails from './RestaurantMenuDetails';
const root = ReactDOM.createRoot(document.getElementById('root'));

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [{
        path: '/',
        element: <BodyComponent />
      }, {
        path: '/contact',
        element: <ContactCompoment />
      },
      {
        path: '/about',
        element: <AboutComponet />
      },
      {
        path: '/RestaurantMenuDetails/:id',
        element: <RestaurantMenuDetails />
      }]
  },
]);

root.render(<RouterProvider router={appRouter} />);

reportWebVitals();
