import { combineReducers } from 'redux'
import { NEW_INPUT, REMOVE_INPUT, SEND_INPUT } from '../actions'

const currentCommand = (state = [], action) => {
    switch(action.type) {
        case NEW_INPUT:
            return [...state, action.input]
        case REMOVE_INPUT:
            return state.filter((input, index) => index !== state.length - 1)
        case SEND_INPUT:
            return []
        default:
            return state
    }
}

const sentCommands = (state = [], action) => {
    switch(action.type) {
        case SEND_INPUT:
            return [...state, action.currentCommand]
        default:
            return state
    }
}

const responses = (state = [], action) => {
    switch(action.type) {
        case SEND_INPUT:
            return [...state, action.response]
        default:
            return state
    }
}

export default combineReducers({
    currentCommand,
    sentCommands,
    responses,
})