import { queryOptions } from "@tanstack/react-query";
import { getPosts, getPost, getPostComments } from "../api/posts";

export function postsQuery() {
  return queryOptions({
    queryKey: ["posts"],
    queryFn: ({ signal }) => getPosts({ signal }),
  });
}

export function postQuery(id) {
  return queryOptions({
    queryKey: ["posts", id],
    queryFn: ({ signal }) => getPost(id, { signal }),
  });
}

export function postCommentsQuery(id) {
  return queryOptions({
    queryKey: ["posts", id, "comments"],
    queryFn: ({ signal }) => getPostComments(id, { signal }),
  });
}
