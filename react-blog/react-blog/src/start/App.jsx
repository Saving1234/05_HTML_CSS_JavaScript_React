import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import queryClient from "./queries/queryClient";
import Layout from "./components/Layout";
import RequireAuth from "./components/RequireAuth";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProfilePage from "./pages/ProfilePage";
import PostListPage from "./pages/PostListPage";
import PostDetailPage from "./pages/PostDetailPage";
import PostFormPage from "./pages/PostFormPage";
import NoticeDetailPage from "./pages/NoticeDetailPage";
import NoticeFormPage from "./pages/NoticeFormPage";
import UserPage from "./pages/UserPage";
import BookmarkPage from "./pages/BookmarkPage";
import NotFoundPage from "./pages/NotFoundPage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      <Route index element={<HomePage />} />
      <Route path="login" element={<LoginPage />} />
      <Route path="signup" element={<SignupPage />} />
      <Route path="posts" element={<PostListPage />} />
      <Route path="posts/:postId" element={<PostDetailPage />} />
      <Route path="users/:userId" element={<UserPage />} />

      {/* 로그인한 회원만 */}
      <Route element={<RequireAuth />}>
        <Route path="me" element={<ProfilePage />} />
        <Route path="bookmarks" element={<BookmarkPage />} />
        <Route path="posts/new" element={<PostFormPage />} />
        <Route path="posts/:postId/edit" element={<PostFormPage />} />
        <Route path="notices/new" element={<NoticeFormPage />} />
        <Route path="notices/:noticeId" element={<NoticeDetailPage />} />
        <Route path="notices/:noticeId/edit" element={<NoticeFormPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Route>,
  ),
);

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {/* 개발 서버에서만 보인다. 배포 빌드에는 포함되지 않는다. */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
