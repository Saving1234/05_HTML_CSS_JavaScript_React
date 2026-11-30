import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { userQuery, userPostsQuery } from "../queries/users";
import { parseId } from "../utils/validate";
import { isNotFound } from "../utils/error";
import QueryStatus from "../components/QueryStatus";
import PostList from "../components/PostList";
import NotFoundPage from "./NotFoundPage";

export default function UserPage() {
  const { userId } = useParams();
  const id = parseId(userId);

  const userQ = useQuery({ ...userQuery(id), enabled: id !== null });
  const postsQ = useQuery({ ...userPostsQuery(id), enabled: id !== null });
  const user = userQ.data;

  if (id === null || (userQ.isError && isNotFound(userQ.error))) {
    return <NotFoundPage message="존재하지 않는 사용자예요." />;
  }

  return (
    <>
      {user ? (
        <section className="card">
          <h1 className="page-title">{user.name}</h1>
          <p className="muted">@{user.username}</p>
          <p>이메일: {user.email}</p>
          <p>전화: {user.phone}</p>
          <p>웹사이트: {user.website}</p>
          <p>회사: {user.company?.name}</p>
        </section>
      ) : (
        <QueryStatus query={userQ} />
      )}

      <h2 className="section-title">작성한 글</h2>
      {postsQ.isSuccess ? (
        <PostList posts={postsQ.data} emptyText="작성한 글이 없어요." />
      ) : (
        <QueryStatus query={postsQ} />
      )}
    </>
  );
}
