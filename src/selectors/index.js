import { createSelector } from 'reselect'

const currentCommandSelector = state => state.currentCommand
const sentCommandsSelector = state => state.sentCommands

export {
    currentCommandSelector,
    sentCommandsSelector,
}