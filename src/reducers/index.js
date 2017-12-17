import { combineReducers } from 'redux'
import { NEW_INPUT, REMOVE_INPUT } from '../actions'

const currentCommand = (state = [], action) => {
    switch(action.type) {
        case NEW_INPUT:
            return [...state, action.input]
        case REMOVE_INPUT:
            return state.filter((input, index) => index !== state.length - 1)
        default:
            return state
    }
}

export default combineReducers({
    currentCommand
})