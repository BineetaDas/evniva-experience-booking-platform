import { createBrowserRouter } from "react-router-dom";

import UserWrapper from "../layouts/userLayouts/UserWrapper";
import AdminWrapper from "../layouts/adminLayouts/AdminWrapper";
import OrganizerWrapper from "../layouts/organizerLayouts/OrganizerWrapper";

// User pages
import Home from "../pages/user/home/Home";
import About from "../pages/user/about/About";
import Contact from "../pages/user/contact/Contact";

// User experience pages
import Movies from "../pages/user/experiences/movies/Movies";
import Activities from "../pages/user/experiences/activities/Activities";
import Plays from "../pages/user/experiences/plays/Plays";
import LiveEvents from "../pages/user/experiences/liveEvents/LiveEvents";
import ExperienceDetails from "../pages/user/experiences/details/ExperienceDetails";

// User account pages
import Profile from "../pages/user/account/Profile";
import Bookings from "../pages/user/account/Bookings";
import Wishlist from "../pages/user/wishlist/Wishlist";

// Admin pages
import Dashboard from "../pages/admin/dashboard/Dashboard";
import Experiences from "../pages/admin/experiences/Experiences";
import Categories from "../pages/admin/categories/Categories";
import AdminBookings from "../pages/admin/bookings/Bookings";
import AdminUsers from "../pages/admin/users/Users";
import Reviews from "../pages/admin/reviews/Reviews";

// Organizer pages
import OrganizerDashboard from "../pages/organizer/dashboard/OrganizerDashboard";

// Authentication
import AdminProtect from "../components/auth/AdminProtect";
import OrganizerProtect from "../components/auth/OrganizerProtect";

// Not Found
import NotFound from "../pages/NotFound";

const Routes = createBrowserRouter([
  // User Panel
  {
    path: "/",
    element: <UserWrapper />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "experiences",
        children: [
          {
            path: "movies",
            element: <Movies />,
          },
          {
            path: "activities",
            element: <Activities />,
          },
          {
            path: "plays",
            element: <Plays />,
          },
          {
            path: "events",
            element: <LiveEvents />,
          },
          {
            path: ":category/:id",
            element: <ExperienceDetails />,
          },
        ],
      },
      {
        path: "account",
        children: [
          {
            path: "profile",
            element: <Profile />,
          },
        ],
      },
      {
        path: "bookings",
        element: <Bookings />,
      },
      {
        path: "wishlist",
        element: <Wishlist />,
      },
    ],
  },

  // Admin Panel
  {
    path: "/admin",
    element: (
      <AdminProtect>
        <AdminWrapper />
      </AdminProtect>
    ),
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "experiences",
        element: <Experiences />,
      },
      {
        path: "categories",
        element: <Categories />,
      },
      {
        path: "bookings",
        element: <AdminBookings />,
      },
      {
        path: "users",
        element: <AdminUsers />,
      },
      {
        path: "reviews",
        element: <Reviews />,
      },
    ],
  },

  // Organizer Panel
  {
    path: "/organizer",
    element: (
      <OrganizerProtect>
        <OrganizerWrapper />
      </OrganizerProtect>
    ),
    children: [
      {
        index: true,
        element: <OrganizerDashboard />,
      },
    ],
  },

  // Not Found
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default Routes;
