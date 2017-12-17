import { createSelector } from 'reselect'

const currentCommandSelector = state => state.currentCommand

const currentCommandStringSelector = createSelector(
    currentCommandSelector,
    currentCommand => currentCommand.join('')
)

export {
    currentCommandStringSelector,
}