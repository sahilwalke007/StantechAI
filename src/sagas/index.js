import { all, fork } from 'redux-saga/effects';
import taskSaga from './taskSaga';

// Root saga
export default function* rootSaga() {
  yield all([
    fork(taskSaga),
  ]);
}
