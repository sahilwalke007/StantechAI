import { createSlice } from '@reduxjs/toolkit';

// Action creators for saga
export const fetchTasksRequest = () => ({ type: 'tasks/fetchTasksRequest' });
export const addTaskRequest = (taskData) => ({ type: 'tasks/addTaskRequest', payload: taskData });
export const updateTaskRequest = (id, taskData) => ({ type: 'tasks/updateTaskRequest', payload: { id, taskData } });
export const deleteTaskRequest = (id) => ({ type: 'tasks/deleteTaskRequest', payload: id });
export const toggleTaskCompletionRequest = (id) => ({ type: 'tasks/toggleTaskCompletionRequest', payload: id });

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: [],
    loading: false,
    error: null,
    filter: 'all', // 'all', 'pending', 'completed'
    sortBy: 'createdAt', // 'createdAt', 'dueDate', 'priority', 'title'
    sortOrder: 'desc', // 'asc', 'desc'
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
      // Fetch tasks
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
      // Add task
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
      // Update task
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
      // Delete task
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
      // Toggle task completion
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

export const { setFilter, setSortBy, setSortOrder, clearError } = taskSlice.actions;

// Saga action creators
export const fetchTasksSuccess = (tasks) => ({ type: 'tasks/fetchTasksSuccess', payload: tasks });
export const fetchTasksFailure = (error) => ({ type: 'tasks/fetchTasksFailure', payload: error });
export const addTaskSuccess = (task) => ({ type: 'tasks/addTaskSuccess', payload: task });
export const addTaskFailure = (error) => ({ type: 'tasks/addTaskFailure', payload: error });
export const updateTaskSuccess = (task) => ({ type: 'tasks/updateTaskSuccess', payload: task });
export const updateTaskFailure = (error) => ({ type: 'tasks/updateTaskFailure', payload: error });
export const deleteTaskSuccess = (id) => ({ type: 'tasks/deleteTaskSuccess', payload: id });
export const deleteTaskFailure = (error) => ({ type: 'tasks/deleteTaskFailure', payload: error });
export const toggleTaskCompletionSuccess = (task) => ({ type: 'tasks/toggleTaskCompletionSuccess', payload: task });
export const toggleTaskCompletionFailure = (error) => ({ type: 'tasks/toggleTaskCompletionFailure', payload: error });

// Selectors
export const selectAllTasks = (state) => state.tasks.items;
export const selectTasksLoading = (state) => state.tasks.loading;
export const selectTasksError = (state) => state.tasks.error;
export const selectTasksFilter = (state) => state.tasks.filter;
export const selectTasksSortBy = (state) => state.tasks.sortBy;
export const selectTasksSortOrder = (state) => state.tasks.sortOrder;

export const selectFilteredTasks = (state) => {
  const { items, filter } = state.tasks;
  switch (filter) {
    case 'pending':
      return items.filter(task => !task.completed);
    case 'completed':
      return items.filter(task => task.completed);
    default:
      return items;
  }
};

export const selectSortedTasks = (state) => {
  const tasks = selectFilteredTasks(state);
  const { sortBy, sortOrder } = state.tasks;
  
  return [...tasks].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Handle date sorting
    if (sortBy === 'createdAt' || sortBy === 'dueDate' || sortBy === 'completedAt') {
      aValue = new Date(aValue || 0);
      bValue = new Date(bValue || 0);
    }
    
    // Handle string sorting
    if (typeof aValue === 'string') {
      aValue = aValue.toLowerCase();
      bValue = bValue.toLowerCase();
    }
    
    if (sortOrder === 'asc') {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });
};

export default taskSlice.reducer;