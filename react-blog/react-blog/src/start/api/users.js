import client from "./client";

export async function getUser(id, { signal } = {}) {
  const res = await client.get(`/users/${id}`, { signal });
  return res.data;
}

export async function getUserPosts(id, { signal } = {}) {
  const res = await client.get(`/users/${id}/posts`, { signal });
  return res.data;
}

export async function getUsers({ signal } = {}) {
  const res = await client.get("/users", { signal });
  return res.data;
}
