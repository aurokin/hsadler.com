import { createSelector } from 'reselect'

const currentCommandSelector = state => state.currentCommand
const sentCommandsSelector = state => state.sentCommands

const currentCommandStringSelector = createSelector(
    currentCommandSelector,
    currentCommand => currentCommand.join('')
)

export {
    currentCommandStringSelector,
    sentCommandsSelector,
}