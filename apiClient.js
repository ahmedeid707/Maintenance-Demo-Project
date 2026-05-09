// ─── API Client ───────────────────────────────────────────────────────────
const axios = require("axios");

const BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * GET /posts or /posts/:id
 */
async function getPosts(id) {
  const url = id ? `${BASE_URL}/posts/${id}` : `${BASE_URL}/posts`;
  const response = await axios.get(url);
  return response.data;
}

/**
 * POST /posts
 */
async function createPost(data) {
  const response = await axios.post(`${BASE_URL}/posts`, data);
  return response.data;
}

/**
 * PUT /posts/:id
 */
async function updatePost(id, data) {
  const response = await axios.put(`${BASE_URL}/posts/${id}`, data);
  return response.data;
}

/**
 * DELETE /posts/:id
 */
async function deletePost(id) {
  const response = await axios.delete(`${BASE_URL}/posts/${id}`);
  return response.status === 200;
}

module.exports = { getPosts, createPost, updatePost, deletePost };
