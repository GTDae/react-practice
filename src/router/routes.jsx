import { Braai, DefaultProfile, ErrorPage, Home, Layout, Profile, Profiles } from "./pages.jsx";

// The routes as plain objects, in their own file. main.jsx would hand this
// to createBrowserRouter. The tests hand the same array to
// createMemoryRouter, so they exercise the real routes with no browser.
const routes = [
  {
    path: "/",
    element: <Layout />,
    // Shown for any address that matches nothing below.
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      {
        path: "profile",
        element: <Profiles />,
        children: [
          { index: true, element: <DefaultProfile /> },
          { path: ":name", element: <Profile /> },
        ],
      },
      { path: "braai", element: <Braai /> },
    ],
  },
];

export default routes;
