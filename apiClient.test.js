// ─── API Tests: apiClient (GET / POST / PUT / DELETE) ─────────────────────
jest.mock("axios");

const axios = require("axios");
const { getPosts, createPost, updatePost, deletePost } = require("./apiClient");

const MOCK_POST = { id: 1, title: "Hello", body: "World", userId: 1 };

beforeEach(() => jest.clearAllMocks());

describe("apiClient — API endpoint tests", () => {
  // ── GET ───────────────────────────────────────────────────────────────────
  describe("GET — getPosts()", () => {
    test("fetches all posts (no id)", async () => {
      const posts = [MOCK_POST, { ...MOCK_POST, id: 2 }];
      axios.get.mockResolvedValue({ data: posts });

      const result = await getPosts();

      expect(axios.get).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts"
      );
      expect(result).toHaveLength(2);
      expect(result[0]).toMatchObject({ id: 1, title: "Hello" });
    });

    test("fetches a single post by id", async () => {
      axios.get.mockResolvedValue({ data: MOCK_POST });

      const result = await getPosts(1);

      expect(axios.get).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts/1"
      );
      expect(result).toEqual(MOCK_POST);
    });

    test("propagates network errors", async () => {
      axios.get.mockRejectedValue(new Error("Network Error"));

      await expect(getPosts()).rejects.toThrow("Network Error");
    });
  });

  // ── POST ──────────────────────────────────────────────────────────────────
  describe("POST — createPost()", () => {
    test("sends data and returns the created resource", async () => {
      const payload = { title: "New Post", body: "Content", userId: 1 };
      const created = { id: 101, ...payload };
      axios.post.mockResolvedValue({ data: created });

      const result = await createPost(payload);

      expect(axios.post).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts",
        payload
      );
      expect(result).toMatchObject({ id: 101, title: "New Post" });
    });

    test("propagates server errors on POST", async () => {
      axios.post.mockRejectedValue(new Error("500 Internal Server Error"));

      await expect(createPost({})).rejects.toThrow("500 Internal Server Error");
    });
  });

  // ── PUT ───────────────────────────────────────────────────────────────────
  describe("PUT — updatePost()", () => {
    test("sends updated data and returns the updated resource", async () => {
      const updates = { title: "Updated Title" };
      const updated = { ...MOCK_POST, ...updates };
      axios.put.mockResolvedValue({ data: updated });

      const result = await updatePost(1, updates);

      expect(axios.put).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts/1",
        updates
      );
      expect(result.title).toBe("Updated Title");
    });

    test("propagates 404 error when post not found", async () => {
      axios.put.mockRejectedValue(new Error("404 Not Found"));

      await expect(updatePost(999, {})).rejects.toThrow("404 Not Found");
    });
  });

  // ── DELETE ────────────────────────────────────────────────────────────────
  describe("DELETE — deletePost()", () => {
    test("returns true on successful deletion (status 200)", async () => {
      axios.delete.mockResolvedValue({ status: 200 });

      const result = await deletePost(1);

      expect(axios.delete).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/posts/1"
      );
      expect(result).toBe(true);
    });

    test("returns false when status is not 200", async () => {
      axios.delete.mockResolvedValue({ status: 404 });

      const result = await deletePost(999);

      expect(result).toBe(false);
    });

    test("propagates network errors on DELETE", async () => {
      axios.delete.mockRejectedValue(new Error("Network Error"));

      await expect(deletePost(1)).rejects.toThrow("Network Error");
    });
  });
});
