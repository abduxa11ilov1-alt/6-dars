import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { BlogProvider } from "./context/BlogContext";
import PublicLayout from "./layouts/PublicLayout";
import AuthLayout from "./layouts/AuthLayout";
import AdminLayout from "./layouts/AdminLayout";
import NotFound from "./pages/public/NotFound";
import Home from "./pages/public/Home";
import Posts from "./pages/public/Posts";
import PostDetail from "./pages/public/PostDetail";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import CreatePost from "./pages/admin/CreatePost";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "posts", element: <Posts /> },
      { path: "posts/:id", element: <PostDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/login",
    element: <AuthLayout />,
    children: [{ index: true, element: <Login /> }],
  },
  {
    path: "/dashboard",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "create-post", element: <CreatePost /> },
      { path: "edit-post/:id", element: <CreatePost /> },
    ],
  },
]);

function App() {
  return (
    <BlogProvider>
      <RouterProvider router={routes} />
    </BlogProvider>
  );
}

export default App;
