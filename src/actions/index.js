import { currentCommandStringSelector } from '../selectors'
import Responses from '../responses/responses.json'

const backspaceCode = 8
const enterCode = 13
const ignoredInputs = [9, 16, 17, 18, 27, 91, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123]

const CLEAR_HISTORY = 'CLEAR_HISTORY'
const clearHistory = () => ({ type: CLEAR_HISTORY })

const NEW_INPUT = 'NEW_INPUT'
const newInput = input => ({ type: NEW_INPUT, input })

const REMOVE_INPUT = 'REMOVE_INPUT'
const removeInput = () => ({ type: REMOVE_INPUT })

const SEND_INPUT = 'SEND_INPUT'
const sendCommand = (currentCommand, response) => ({ type: SEND_INPUT, currentCommand, response })

const getResponse = cmd => {
    if (Responses.hasOwnProperty(cmd)) {
        return Responses[cmd]
    } else {
        return "Unknown Command"
    }
}

const verifyInput = (code, input) => (dispatch, getState) => {
    if (code === backspaceCode) {
        dispatch(removeInput())
    } else if (code === enterCode) {
        const command = currentCommandStringSelector(getState()).toLowerCase()
        if (command === "cls" || command == "clear") {
            dispatch(clearHistory())
        } else {
            dispatch(sendCommand(command, getResponse(command)))
        }
    } else if (!ignoredInputs.includes(code)) {
        dispatch(newInput(input))
    }
}

export {
    CLEAR_HISTORY,
    NEW_INPUT,
    REMOVE_INPUT,
    SEND_INPUT,
    verifyInput,
}