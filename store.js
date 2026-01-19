const { compose, createStore, applyMiddleware } = window.Redux;
import reducer from './reducer.js';
import logging from './logging.js'

const composed = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const store = createStore(
    reducer,
    composed(applyMiddleware(logging))
)

export default store;