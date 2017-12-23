import { combineReducers } from 'redux'
import shortid from 'shortid'
import { CLEAR_HISTORY, NEW_INPUT, REMOVE_INPUT, SEND_INPUT } from '../actions'

const buildCommand = (command, hidden) => ({ id: shortid.generate(), command, hidden })

const currentCommand = (state = [], action) => {
    switch(action.type) {
        case CLEAR_HISTORY:
            return []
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

const sentCommands = (state = [buildCommand("splash", true)], action) => {
    switch(action.type) {
        case CLEAR_HISTORY:
            return []
        case SEND_INPUT:
            return [...state, buildCommand(action.currentCommand, false)]
        default:
            return state
    }
}

export default combineReducers({
    currentCommand,
    sentCommands,
})