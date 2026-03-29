// ============================================================
//  TEST DATA - SERVICE 1 (Activities)
//  Keep all test input data here, separate from test logic
// ============================================================

export const service1Data = {

  // ---- POST test data ----
  post: {
    valid: {
      id: 0,
      title: "Test Activity",
      dueDate: "2026-06-01T10:00:00.000Z",
      completed: false,
    },
    completed: {
      id: 0,
      title: "Completed Activity",
      dueDate: "2026-06-01T10:00:00.000Z",
      completed: true,
    },
  },

  // ---- PUT test data ----
  put: {
    updateActivity: {
      id: 1,
      title: "Updated Activity Title",
      dueDate: "2026-07-01T10:00:00.000Z",
      completed: true,
    },
  },

  // ---- GET test data ----
  get: {
    validId: 1,
    invalidId: 99999,
  },

};
