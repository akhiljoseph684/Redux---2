import store from './store.js';
import {inc, dec} from './reducer.js'

document.getElementById('btn').addEventListener('click', () => {
    console.log(store.getState())
})
document.getElementById('inc').addEventListener('click', () => {
    store.dispatch({type: inc})
    console.log(store.getState())
})
document.getElementById('dec').addEventListener('click', () => {
    store.dispatch({type: dec})
    console.log(store.getState())
})