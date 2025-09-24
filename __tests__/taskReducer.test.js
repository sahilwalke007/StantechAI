// Test file for testing the reducer functionality directly
const { createSlice } = require('@reduxjs/toolkit');

// Create a simple test slice to test reducer functionality
const testSlice = createSlice({
  name: 'test',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: 'all',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase('tasks/fetchTasksRequest', (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase('tasks/fetchTasksSuccess', (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase('tasks/fetchTasksFailure', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('tasks/addTaskRequest', (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase('tasks/addTaskSuccess', (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase('tasks/addTaskFailure', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('tasks/updateTaskRequest', (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase('tasks/updateTaskSuccess', (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase('tasks/updateTaskFailure', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('tasks/deleteTaskRequest', (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase('tasks/deleteTaskSuccess', (state, action) => {
        state.loading = false;
        state.items = state.items.filter(task => task.id !== action.payload);
      })
      .addCase('tasks/deleteTaskFailure', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase('tasks/toggleTaskCompletionRequest', (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase('tasks/toggleTaskCompletionSuccess', (state, action) => {
        state.loading = false;
        const index = state.items.findIndex(task => task.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase('tasks/toggleTaskCompletionFailure', (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

const { setFilter, setSortBy, setSortOrder, clearError } = testSlice.actions;

describe('Task Reducer Functionality', () => {
  const initialState = {
    items: [],
    loading: false,
    error: null,
    filter: 'all',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  };

  const mockTasks = [
    {
      id: 1,
      title: 'Test Task 1',
      description: 'Test Description 1',
      priority: 'high',
      status: 'pending',
      completed: false,
      dueDate: '2024-01-15',
      createdAt: '2024-01-01T10:00:00Z',
      updatedAt: '2024-01-01T10:00:00Z',
      completedAt: null,
      category: 'work',
      tags: 'urgent',
      location: 'office',
      reminder: '30 minutes before',
    },
    {
      id: 2,
      title: 'Test Task 2',
      description: 'Test Description 2',
      priority: 'medium',
      status: 'completed',
      completed: true,
      dueDate: '2024-01-10',
      createdAt: '2024-01-02T10:00:00Z',
      updatedAt: '2024-01-02T10:00:00Z',
      completedAt: '2024-01-02T12:00:00Z',
      category: 'personal',
      tags: 'shopping',
      location: 'home',
      reminder: null,
    },
  ];

  describe('initial state', () => {
    it('should return the initial state', () => {
      expect(testSlice.reducer(undefined, { type: 'unknown' })).toEqual(initialState);
    });
  });

  describe('reducers', () => {
    describe('setFilter', () => {
      it('should set the filter to pending', () => {
        const actual = testSlice.reducer(initialState, setFilter('pending'));
        expect(actual.filter).toEqual('pending');
      });

      it('should set the filter to completed', () => {
        const actual = testSlice.reducer(initialState, setFilter('completed'));
        expect(actual.filter).toEqual('completed');
      });

      it('should set the filter to all', () => {
        const actual = testSlice.reducer(initialState, setFilter('all'));
        expect(actual.filter).toEqual('all');
      });
    });

    describe('setSortBy', () => {
      it('should set sortBy to dueDate', () => {
        const actual = testSlice.reducer(initialState, setSortBy('dueDate'));
        expect(actual.sortBy).toEqual('dueDate');
      });

      it('should set sortBy to priority', () => {
        const actual = testSlice.reducer(initialState, setSortBy('priority'));
        expect(actual.sortBy).toEqual('priority');
      });

      it('should set sortBy to title', () => {
        const actual = testSlice.reducer(initialState, setSortBy('title'));
        expect(actual.sortBy).toEqual('title');
      });
    });

    describe('setSortOrder', () => {
      it('should set sortOrder to asc', () => {
        const actual = testSlice.reducer(initialState, setSortOrder('asc'));
        expect(actual.sortOrder).toEqual('asc');
      });

      it('should set sortOrder to desc', () => {
        const actual = testSlice.reducer(initialState, setSortOrder('desc'));
        expect(actual.sortOrder).toEqual('desc');
      });
    });

    describe('clearError', () => {
      it('should clear the error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, clearError());
        expect(actual.error).toBeNull();
      });
    });
  });

  describe('extraReducers', () => {
    describe('fetchTasksRequest', () => {
      it('should set loading to true and clear error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, { type: 'tasks/fetchTasksRequest' });
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
      });
    });

    describe('fetchTasksSuccess', () => {
      it('should set loading to false and update items', () => {
        const loadingState = { ...initialState, loading: true };
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/fetchTasksSuccess', 
          payload: mockTasks 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items).toEqual(mockTasks);
      });
    });

    describe('fetchTasksFailure', () => {
      it('should set loading to false and set error', () => {
        const loadingState = { ...initialState, loading: true };
        const errorMessage = 'Failed to fetch tasks';
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/fetchTasksFailure', 
          payload: errorMessage 
        });
        expect(actual.loading).toBe(false);
        expect(actual.error).toEqual(errorMessage);
      });
    });

    describe('addTaskRequest', () => {
      it('should set loading to true and clear error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, { type: 'tasks/addTaskRequest' });
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
      });
    });

    describe('addTaskSuccess', () => {
      it('should set loading to false and add task to items', () => {
        const loadingState = { ...initialState, loading: true, items: [mockTasks[0]] };
        const newTask = mockTasks[1];
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/addTaskSuccess', 
          payload: newTask 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items).toHaveLength(2);
        expect(actual.items[1]).toEqual(newTask);
      });
    });

    describe('addTaskFailure', () => {
      it('should set loading to false and set error', () => {
        const loadingState = { ...initialState, loading: true };
        const errorMessage = 'Failed to add task';
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/addTaskFailure', 
          payload: errorMessage 
        });
        expect(actual.loading).toBe(false);
        expect(actual.error).toEqual(errorMessage);
      });
    });

    describe('updateTaskRequest', () => {
      it('should set loading to true and clear error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, { type: 'tasks/updateTaskRequest' });
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
      });
    });

    describe('updateTaskSuccess', () => {
      it('should set loading to false and update existing task', () => {
        const stateWithTasks = { ...initialState, loading: true, items: [...mockTasks] };
        const updatedTask = { ...mockTasks[0], title: 'Updated Task Title' };
        const actual = testSlice.reducer(stateWithTasks, { 
          type: 'tasks/updateTaskSuccess', 
          payload: updatedTask 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items[0]).toEqual(updatedTask);
        expect(actual.items).toHaveLength(2);
      });

      it('should not update task if task not found', () => {
        const stateWithTasks = { ...initialState, loading: true, items: [...mockTasks] };
        const updatedTask = { ...mockTasks[0], id: 999, title: 'Updated Task Title' };
        const actual = testSlice.reducer(stateWithTasks, { 
          type: 'tasks/updateTaskSuccess', 
          payload: updatedTask 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items[0]).toEqual(mockTasks[0]); // Should remain unchanged
      });
    });

    describe('updateTaskFailure', () => {
      it('should set loading to false and set error', () => {
        const loadingState = { ...initialState, loading: true };
        const errorMessage = 'Failed to update task';
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/updateTaskFailure', 
          payload: errorMessage 
        });
        expect(actual.loading).toBe(false);
        expect(actual.error).toEqual(errorMessage);
      });
    });

    describe('deleteTaskRequest', () => {
      it('should set loading to true and clear error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, { type: 'tasks/deleteTaskRequest' });
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
      });
    });

    describe('deleteTaskSuccess', () => {
      it('should set loading to false and remove task from items', () => {
        const stateWithTasks = { ...initialState, loading: true, items: [...mockTasks] };
        const actual = testSlice.reducer(stateWithTasks, { 
          type: 'tasks/deleteTaskSuccess', 
          payload: 1 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items).toHaveLength(1);
        expect(actual.items.find(task => task.id === 1)).toBeUndefined();
      });
    });

    describe('deleteTaskFailure', () => {
      it('should set loading to false and set error', () => {
        const loadingState = { ...initialState, loading: true };
        const errorMessage = 'Failed to delete task';
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/deleteTaskFailure', 
          payload: errorMessage 
        });
        expect(actual.loading).toBe(false);
        expect(actual.error).toEqual(errorMessage);
      });
    });

    describe('toggleTaskCompletionRequest', () => {
      it('should set loading to true and clear error', () => {
        const stateWithError = { ...initialState, error: 'Some error' };
        const actual = testSlice.reducer(stateWithError, { type: 'tasks/toggleTaskCompletionRequest' });
        expect(actual.loading).toBe(true);
        expect(actual.error).toBeNull();
      });
    });

    describe('toggleTaskCompletionSuccess', () => {
      it('should set loading to false and update task completion status', () => {
        const stateWithTasks = { ...initialState, loading: true, items: [...mockTasks] };
        const toggledTask = { ...mockTasks[0], completed: true, completedAt: '2024-01-01T12:00:00Z' };
        const actual = testSlice.reducer(stateWithTasks, { 
          type: 'tasks/toggleTaskCompletionSuccess', 
          payload: toggledTask 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items[0]).toEqual(toggledTask);
      });

      it('should not update task if task not found', () => {
        const stateWithTasks = { ...initialState, loading: true, items: [...mockTasks] };
        const toggledTask = { ...mockTasks[0], id: 999, completed: true };
        const actual = testSlice.reducer(stateWithTasks, { 
          type: 'tasks/toggleTaskCompletionSuccess', 
          payload: toggledTask 
        });
        expect(actual.loading).toBe(false);
        expect(actual.items[0]).toEqual(mockTasks[0]); // Should remain unchanged
      });
    });

    describe('toggleTaskCompletionFailure', () => {
      it('should set loading to false and set error', () => {
        const loadingState = { ...initialState, loading: true };
        const errorMessage = 'Failed to toggle task completion';
        const actual = testSlice.reducer(loadingState, { 
          type: 'tasks/toggleTaskCompletionFailure', 
          payload: errorMessage 
        });
        expect(actual.loading).toBe(false);
        expect(actual.error).toEqual(errorMessage);
      });
    });
  });
});
