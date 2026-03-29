// ============================================================
//  TEST DATA - SERVICE 2 (Posts)
//  Keep all test input data here, separate from test logic
// ============================================================

export const service2Data = {

  // ---- POST test data ----
  post: {
    valid: {
      title: "My New Post",
      body: "This is the body of the post",
      userId: 1,
    },
    anotherPost: {
      title: "Second Post",
      body: "Body of second post",
      userId: 2,
    },
  },

  // ---- PUT test data ----
  put: {
    updatePost: {
      id: 1,
      title: "Updated Post Title",
      body: "Updated body content",
      userId: 1,
    },
  },

  // ---- GET test data ----
  get: {
    validId: 1,
    invalidId: 99999,
  },

};
