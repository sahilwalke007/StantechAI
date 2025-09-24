// Simple test file focusing on selectors and action creators
const {
  setFilter,
  setSortBy,
  setSortOrder,
  clearError,
  fetchTasksRequest,
  fetchTasksSuccess,
  fetchTasksFailure,
  addTaskRequest,
  addTaskSuccess,
  addTaskFailure,
  updateTaskRequest,
  updateTaskSuccess,
  updateTaskFailure,
  deleteTaskRequest,
  deleteTaskSuccess,
  deleteTaskFailure,
  toggleTaskCompletionRequest,
  toggleTaskCompletionSuccess,
  toggleTaskCompletionFailure,
  selectAllTasks,
  selectTasksLoading,
  selectTasksError,
  selectTasksFilter,
  selectTasksSortBy,
  selectTasksSortOrder,
  selectFilteredTasks,
  selectSortedTasks,
} = require('../src/store/taskSlice');

describe('taskSlice - Simple Tests', () => {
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
    {
      id: 3,
      title: 'Test Task 3',
      description: 'Test Description 3',
      priority: 'low',
      status: 'pending',
      completed: false,
      dueDate: null,
      createdAt: '2024-01-03T10:00:00Z',
      updatedAt: '2024-01-03T10:00:00Z',
      completedAt: null,
      category: 'work',
      tags: 'meeting',
      location: 'office',
      reminder: '1 hour before',
    },
  ];

  const mockState = {
    tasks: {
      items: mockTasks,
      loading: false,
      error: null,
      filter: 'all',
      sortBy: 'createdAt',
      sortOrder: 'desc',
    },
  };

  describe('Action Creators', () => {
    describe('fetchTasksRequest', () => {
      it('should create the correct action', () => {
        const action = fetchTasksRequest();
        expect(action).toEqual({ type: 'tasks/fetchTasksRequest' });
      });
    });

    describe('addTaskRequest', () => {
      it('should create the correct action with payload', () => {
        const taskData = { title: 'New Task', description: 'New Description' };
        const action = addTaskRequest(taskData);
        expect(action).toEqual({ 
          type: 'tasks/addTaskRequest', 
          payload: taskData 
        });
      });
    });

    describe('updateTaskRequest', () => {
      it('should create the correct action with id and taskData', () => {
        const id = 1;
        const taskData = { title: 'Updated Task' };
        const action = updateTaskRequest(id, taskData);
        expect(action).toEqual({ 
          type: 'tasks/updateTaskRequest', 
          payload: { id, taskData } 
        });
      });
    });

    describe('deleteTaskRequest', () => {
      it('should create the correct action with id', () => {
        const id = 1;
        const action = deleteTaskRequest(id);
        expect(action).toEqual({ 
          type: 'tasks/deleteTaskRequest', 
          payload: id 
        });
      });
    });

    describe('toggleTaskCompletionRequest', () => {
      it('should create the correct action with id', () => {
        const id = 1;
        const action = toggleTaskCompletionRequest(id);
        expect(action).toEqual({ 
          type: 'tasks/toggleTaskCompletionRequest', 
          payload: id 
        });
      });
    });

    describe('Success Actions', () => {
      it('should create fetchTasksSuccess action', () => {
        const action = fetchTasksSuccess(mockTasks);
        expect(action).toEqual({ 
          type: 'tasks/fetchTasksSuccess', 
          payload: mockTasks 
        });
      });

      it('should create addTaskSuccess action', () => {
        const newTask = mockTasks[0];
        const action = addTaskSuccess(newTask);
        expect(action).toEqual({ 
          type: 'tasks/addTaskSuccess', 
          payload: newTask 
        });
      });

      it('should create updateTaskSuccess action', () => {
        const updatedTask = mockTasks[0];
        const action = updateTaskSuccess(updatedTask);
        expect(action).toEqual({ 
          type: 'tasks/updateTaskSuccess', 
          payload: updatedTask 
        });
      });

      it('should create deleteTaskSuccess action', () => {
        const id = 1;
        const action = deleteTaskSuccess(id);
        expect(action).toEqual({ 
          type: 'tasks/deleteTaskSuccess', 
          payload: id 
        });
      });

      it('should create toggleTaskCompletionSuccess action', () => {
        const toggledTask = mockTasks[0];
        const action = toggleTaskCompletionSuccess(toggledTask);
        expect(action).toEqual({ 
          type: 'tasks/toggleTaskCompletionSuccess', 
          payload: toggledTask 
        });
      });
    });

    describe('Failure Actions', () => {
      it('should create fetchTasksFailure action', () => {
        const error = 'Failed to fetch tasks';
        const action = fetchTasksFailure(error);
        expect(action).toEqual({ 
          type: 'tasks/fetchTasksFailure', 
          payload: error 
        });
      });

      it('should create addTaskFailure action', () => {
        const error = 'Failed to add task';
        const action = addTaskFailure(error);
        expect(action).toEqual({ 
          type: 'tasks/addTaskFailure', 
          payload: error 
        });
      });

      it('should create updateTaskFailure action', () => {
        const error = 'Failed to update task';
        const action = updateTaskFailure(error);
        expect(action).toEqual({ 
          type: 'tasks/updateTaskFailure', 
          payload: error 
        });
      });

      it('should create deleteTaskFailure action', () => {
        const error = 'Failed to delete task';
        const action = deleteTaskFailure(error);
        expect(action).toEqual({ 
          type: 'tasks/deleteTaskFailure', 
          payload: error 
        });
      });

      it('should create toggleTaskCompletionFailure action', () => {
        const error = 'Failed to toggle task completion';
        const action = toggleTaskCompletionFailure(error);
        expect(action).toEqual({ 
          type: 'tasks/toggleTaskCompletionFailure', 
          payload: error 
        });
      });
    });
  });

  describe('Selectors', () => {
    describe('Basic Selectors', () => {
      it('should return all tasks', () => {
        const result = selectAllTasks(mockState);
        expect(result).toEqual(mockTasks);
      });

      it('should return loading state', () => {
        const result = selectTasksLoading(mockState);
        expect(result).toBe(false);
      });

      it('should return error state', () => {
        const result = selectTasksError(mockState);
        expect(result).toBeNull();
      });

      it('should return filter state', () => {
        const result = selectTasksFilter(mockState);
        expect(result).toBe('all');
      });

      it('should return sortBy state', () => {
        const result = selectTasksSortBy(mockState);
        expect(result).toBe('createdAt');
      });

      it('should return sortOrder state', () => {
        const result = selectTasksSortOrder(mockState);
        expect(result).toBe('desc');
      });
    });

    describe('selectFilteredTasks', () => {
      it('should return all tasks when filter is "all"', () => {
        const result = selectFilteredTasks(mockState);
        expect(result).toEqual(mockTasks);
      });

      it('should return only pending tasks when filter is "pending"', () => {
        const stateWithPendingFilter = {
          ...mockState,
          tasks: { ...mockState.tasks, filter: 'pending' },
        };
        const result = selectFilteredTasks(stateWithPendingFilter);
        expect(result).toHaveLength(2);
        expect(result.every(task => !task.completed)).toBe(true);
      });

      it('should return only completed tasks when filter is "completed"', () => {
        const stateWithCompletedFilter = {
          ...mockState,
          tasks: { ...mockState.tasks, filter: 'completed' },
        };
        const result = selectFilteredTasks(stateWithCompletedFilter);
        expect(result).toHaveLength(1);
        expect(result.every(task => task.completed)).toBe(true);
      });
    });

    describe('selectSortedTasks', () => {
      it('should sort tasks by createdAt in descending order by default', () => {
        const result = selectSortedTasks(mockState);
        expect(result[0].id).toBe(3); // Most recent
        expect(result[1].id).toBe(2);
        expect(result[2].id).toBe(1); // Oldest
      });

      it('should sort tasks by createdAt in ascending order', () => {
        const stateWithAscOrder = {
          ...mockState,
          tasks: { ...mockState.tasks, sortOrder: 'asc' },
        };
        const result = selectSortedTasks(stateWithAscOrder);
        expect(result[0].id).toBe(1); // Oldest
        expect(result[1].id).toBe(2);
        expect(result[2].id).toBe(3); // Most recent
      });

      it('should sort tasks by dueDate', () => {
        const stateWithDueDateSort = {
          ...mockState,
          tasks: { ...mockState.tasks, sortBy: 'dueDate' },
        };
        const result = selectSortedTasks(stateWithDueDateSort);
        // Tasks with dueDate should come first, then null dates
        expect(result[0].id).toBe(1); // Has dueDate: 2024-01-15 (more recent)
        expect(result[1].id).toBe(2); // Has dueDate: 2024-01-10 (older)
        expect(result[2].id).toBe(3); // No dueDate (null)
      });

      it('should sort tasks by priority', () => {
        const stateWithPrioritySort = {
          ...mockState,
          tasks: { ...mockState.tasks, sortBy: 'priority' },
        };
        const result = selectSortedTasks(stateWithPrioritySort);
        // Priority sorting is alphabetical by default (desc order)
        expect(result[0].priority).toBe('medium'); // 'medium' comes first alphabetically
        expect(result[1].priority).toBe('low');
        expect(result[2].priority).toBe('high');
      });

      it('should sort tasks by title alphabetically', () => {
        const stateWithTitleSort = {
          ...mockState,
          tasks: { ...mockState.tasks, sortBy: 'title' },
        };
        const result = selectSortedTasks(stateWithTitleSort);
        // Title sorting is alphabetical in desc order by default
        expect(result[0].title).toBe('Test Task 3'); // 'Test Task 3' comes first alphabetically
        expect(result[1].title).toBe('Test Task 2');
        expect(result[2].title).toBe('Test Task 1');
      });

      it('should combine filtering and sorting', () => {
        const stateWithFilterAndSort = {
          ...mockState,
          tasks: { 
            ...mockState.tasks, 
            filter: 'pending',
            sortBy: 'priority',
            sortOrder: 'asc'
          },
        };
        const result = selectSortedTasks(stateWithFilterAndSort);
        expect(result).toHaveLength(2); // Only pending tasks
        expect(result[0].priority).toBe('high'); // Sorted by priority asc
        expect(result[1].priority).toBe('low');
        expect(result.every(task => !task.completed)).toBe(true); // All pending
      });
    });
  });

  describe('Action Creator Functions', () => {
    it('should have setFilter function', () => {
      expect(typeof setFilter).toBe('function');
    });

    it('should have setSortBy function', () => {
      expect(typeof setSortBy).toBe('function');
    });

    it('should have setSortOrder function', () => {
      expect(typeof setSortOrder).toBe('function');
    });

    it('should have clearError function', () => {
      expect(typeof clearError).toBe('function');
    });
  });
});
