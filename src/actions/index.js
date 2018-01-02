import { currentCommandSelector } from '../selectors'

const CLEAR_HISTORY = 'CLEAR_HISTORY'
const clearHistory = () => ({ type: CLEAR_HISTORY })

const NEW_INPUT = 'NEW_INPUT'
const newInput = input => ({ type: NEW_INPUT, input })

const SEND_COMMAND = 'SEND_COMMAND'
const sendCommand = currentCommand => ({ type: SEND_COMMAND, currentCommand })

const submitInput = () => (dispatch, getState) => {
    const cmd = currentCommandSelector(getState())

    if (cmd.toLowerCase() === "cls" || cmd.toLowerCase() === "clear") {
        dispatch(clearHistory())
    } else {
        dispatch(sendCommand(cmd))
    }
}

const updateInput = input => dispatch => {
    console.log(input)
    dispatch(newInput(input))
}

export {
    CLEAR_HISTORY,
    NEW_INPUT,
    SEND_COMMAND,
    newInput,
    submitInput,
}