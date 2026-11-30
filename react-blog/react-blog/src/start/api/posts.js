import client from "./client";

export async function getPosts({ signal } = {}) {
  const res = await client.get("/posts", { signal });
  return res.data;
}

export async function getPost(id, { signal } = {}) {
  const res = await client.get(`/posts/${id}`, { signal });
  return res.data;
}

export async function getPostComments(id, { signal } = {}) {
  const res = await client.get(`/posts/${id}/comments`, { signal });
  return res.data;
}
