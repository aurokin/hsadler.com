const NEW_INPUT = 'NEW_INPUT'
const newInput = input => ({ type: NEW_INPUT, input })

const REMOVE_INPUT = 'REMOVE_INPUT'
const removeInput = () => ({ type: REMOVE_INPUT })

const verifyInput = (code, input) => dispatch => {
    if (code === 8) {
        dispatch(removeInput())
    } else if (![16].includes(code)) {
        dispatch(newInput(input))
    }
}

export {
    NEW_INPUT,
    REMOVE_INPUT,
    verifyInput,
}