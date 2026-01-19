const logging = state => next => action => {
    let result = next(action);
    return result
}
export default logging