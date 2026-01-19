export const inc = 'INCREMENT';
export const dec = 'DECREMENT';
const intialValue = 0

const reducer = (state = intialValue, action) => {
    switch(action.type){
        case inc : return state + 1;
        case dec : return state - 1;
        default : return state;
    }
}

export default reducer;