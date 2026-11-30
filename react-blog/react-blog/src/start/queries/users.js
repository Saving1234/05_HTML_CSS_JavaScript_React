import { queryOptions } from "@tanstack/react-query";
import { getUsers, getUser, getUserPosts } from "../api/users";

export function usersQuery() {
  return queryOptions({
    queryKey: ["users"],
    queryFn: ({ signal }) => getUsers({ signal }),
  });
}

export function userQuery(id) {
  return queryOptions({
    queryKey: ["users", id],
    queryFn: ({ signal }) => getUser(id, { signal }),
  });
}

export function userPostsQuery(id) {
  return queryOptions({
    queryKey: ["users", id, "posts"],
    queryFn: ({ signal }) => getUserPosts(id, { signal }),
  });
}
