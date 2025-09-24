import { call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import { DatabaseService } from '../services/DatabaseService';
import {
  fetchTasksSuccess,
  fetchTasksFailure,
  addTaskSuccess,
  addTaskFailure,
  updateTaskSuccess,
  updateTaskFailure,
  deleteTaskSuccess,
  deleteTaskFailure,
  toggleTaskCompletionSuccess,
  toggleTaskCompletionFailure,
} from '../store/taskSlice';

// Worker saga for fetching tasks
function* fetchTasksSaga() {
  try {
    console.log('🔄 Fetching tasks from database...');
    const tasks = yield call(DatabaseService.getAllTasks);
    console.log('📋 Fetched tasks:', tasks);
    yield put(fetchTasksSuccess(tasks));
  } catch (error) {
    console.error('❌ Error fetching tasks:', error);
    yield put(fetchTasksFailure(error.message));
  }
}

// Worker saga for adding a task
function* addTaskSaga(action) {
  try {
    console.log('➕ Adding task:', action.payload);
    const newTask = yield call(DatabaseService.addTask, action.payload);
    console.log('✅ Task added successfully:', newTask);
    yield put(addTaskSuccess(newTask));
  } catch (error) {
    console.error('❌ Error adding task:', error);
    yield put(addTaskFailure(error.message));
  }
}

// Worker saga for updating a task
function* updateTaskSaga(action) {
  try {
    const { id, taskData } = action.payload;
    const updatedTask = yield call(DatabaseService.updateTask, id, taskData);
    yield put(updateTaskSuccess(updatedTask));
  } catch (error) {
    yield put(updateTaskFailure(error.message));
  }
}

// Worker saga for deleting a task
function* deleteTaskSaga(action) {
  try {
    yield call(DatabaseService.deleteTask, action.payload);
    yield put(deleteTaskSuccess(action.payload));
  } catch (error) {
    yield put(deleteTaskFailure(error.message));
  }
}

// Worker saga for toggling task completion
function* toggleTaskCompletionSaga(action) {
  try {
    const taskId = action.payload;
    const task = yield call(DatabaseService.getTaskById, taskId);
    const updatedTask = yield call(DatabaseService.updateTask, taskId, {
      ...task,
      completed: !task.completed,
      completedAt: !task.completed ? new Date().toISOString() : null,
    });
    yield put(toggleTaskCompletionSuccess(updatedTask));
  } catch (error) {
    yield put(toggleTaskCompletionFailure(error.message));
  }
}

// Watcher saga
export function* taskSaga() {
  yield takeLatest('tasks/fetchTasksRequest', fetchTasksSaga);
  yield takeEvery('tasks/addTaskRequest', addTaskSaga);
  yield takeEvery('tasks/updateTaskRequest', updateTaskSaga);
  yield takeEvery('tasks/deleteTaskRequest', deleteTaskSaga);
  yield takeEvery('tasks/toggleTaskCompletionRequest', toggleTaskCompletionSaga);
}

export default taskSaga;
