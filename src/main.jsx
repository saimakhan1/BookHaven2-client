import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayOut from "./components/LayOut/RootLayOut.jsx";
import Home from "./components/Home/Home.jsx";
import AllBooks from "./components/AllBooks/AllBooks.jsx";
import AuthProvider from "./Contexts/AuthProvider.jsx";
import Register from "./components/Register/Register.jsx";
import AddBook from "./components/AddBook/AddBook.jsx";
import MyBooks from "./components/MyBooks/MyBooks.jsx";
import PrivateRoute from "./Routes/PrivateRoute.jsx";
import BookDetails from "./components/BookDetails/BookDetails.jsx";
import LogIn from "./components/LogIn/LogIn.jsx";
import ErrorPage from "./components/ErrorPage/ErrorPage.jsx";
import UpdateBook from "./components/UpdateBook/UpdateBook.jsx";
import DashboardLayout from "./components/LayOut/DashboardLayout.jsx";
import { Component, Contact, Settings, Settings2 } from "lucide-react";
import Dashboard from "./components/Dashboard/Dashboard.jsx";
import Charts from "./components/Charts/Charts.jsx";
import Set1 from "./components/Set1/Set1.jsx";
import TopBooks from "./components/TopRatedBooks/TopBooks.jsx";
import Contacts from "./components/Contacts/ContactPage.jsx";
import ContactPage from "./components/Contacts/ContactPage.jsx";
import MyProfile from "./components/MyProfile/MyProfile.jsx";
import DashboardInsights from "./components/DashboardInsights/DashboardInsights.jsx";

const router = createBrowserRouter([
  {
    path: "/",

    Component: RootLayOut,
    errorElement:<ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "all-books",
        Component: AllBooks,
      },
       {
        path: "top-books",
        Component:TopBooks,
      },
       {
        path: "contact",
        Component: ContactPage
      },
      {
        path: "/register",
        Component: Register,
      },
      // {
      //   path: "/addBook",
      //   element: (
      //     <PrivateRoute>
      //       <AddBook></AddBook>
      //     </PrivateRoute>
      //   ),
      // },
      // {
      //   path: "/myBooks",
      //   element: (
      //     <PrivateRoute>
      //       <MyBooks></MyBooks>
      //     </PrivateRoute>
      //   ),
      // },
      {
        path: "/book-details/:id",
        loader: ({ params }) =>
          fetch(`https://the-book-haven-server-rose.vercel.app/books/${params.id}`),
        element: (
          // <PrivateRoute>
            <BookDetails></BookDetails>
          //  </PrivateRoute> 
        ),
      },
      {
        path:'/login',
        Component:LogIn
      },
    
         {
        path: "/update-book/:id",
        loader: ({ params }) =>
          fetch(`https://the-book-haven-server-rose.vercel.app/books/${params.id}`),
        element: (
          <PrivateRoute>
            <UpdateBook></UpdateBook>
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path:'/dashboard',
    Component:DashboardLayout,
    children:[
      {
        index:true,
        Component:Dashboard
      },
      {
        path:"all-books",
      Component:Dashboard
      },
       {
        path:"addBook",
      element:<AddBook></AddBook>
      },
       {
        path:"chart",
      Component:Charts
      },
        {
        path:"my-books",
      Component:MyBooks
      },
        {
        path:"my-profile",
      Component:MyProfile
      },
      {
        path:"dashboard-insights",
        Component:DashboardInsights
      }
    ]

  }
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>
);
