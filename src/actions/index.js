import { currentCommandStringSelector } from '../selectors'
import Responses from '../responses/responses.json'

const backspaceCode = 8
const enterCode = 13
const ignoredInputs = [9, 16, 17, 18, 27, 91, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123]

const NEW_INPUT = 'NEW_INPUT'
const newInput = input => ({ type: NEW_INPUT, input })

const REMOVE_INPUT = 'REMOVE_INPUT'
const removeInput = () => ({ type: REMOVE_INPUT })

const SEND_INPUT = 'SEND_INPUT'
const sendCommand = (currentCommand, response) => ({ type: SEND_INPUT, currentCommand, response })

const getResponse = command => {
    console.log(Responses)
    const cmd = command.toLowerCase()
    if (Responses.hasOwnProperty(cmd)) {
        return Responses[cmd]
    } else {
        return "Unknown Command"
    }
}

const verifyInput = (code, input) => (dispatch, getState) => {
    console.log(code)
    if (code === backspaceCode) {
        dispatch(removeInput())
    } else if (code === enterCode) {
        const command = currentCommandStringSelector(getState())
        dispatch(sendCommand(command, getResponse(command)))
    } else if (!ignoredInputs.includes(code)) {
        dispatch(newInput(input))
    }
}

export {
    NEW_INPUT,
    REMOVE_INPUT,
    SEND_INPUT,
    verifyInput,
}