import { useQuery } from "@tanstack/react-query";
import { postsQuery } from "../queries/posts";
import { usersQuery } from "../queries/users";
import useAuthStore from "../store/useAuthStore";
import useContentStore from "../store/useContentStore";

/**
 * 회원 게시글 + JSONPlaceholder 글, 그리고 작성자 이름 찾기.
 * posts: false / users: false면 해당 요청을 보내지 않는다.
 */
export default function useAllPosts({ posts = true, users = false } = {}) {
  const postsQ = useQuery({ ...postsQuery(), enabled: posts });
  const usersQ = useQuery({ ...usersQuery(), enabled: users });
  const localPosts = useContentStore((s) => s.posts);
  const members = useAuthStore((s) => s.members);

  const authorName = (post) =>
    post.authorId != null
      ? (members.find((m) => m.id === post.authorId)?.nickname ?? "")
      : (usersQ.data?.find((u) => u.id === post.userId)?.name ?? "");

  return { all: [...localPosts, ...(postsQ.data ?? [])], postsQ, usersQ, authorName };
}
