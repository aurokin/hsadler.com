import { connect } from 'react-redux'
import Terminal from '../components/terminal/terminal'
import { sentCommandsSelector, responsesSelector } from '../selectors'

const mapStateToProps = state => ({
    sentCommands: sentCommandsSelector(state),
    responses: responsesSelector(state),
})

const mapDispatchToProps = dispatch => ({})

const TerminalWrapper = connect(mapStateToProps, mapDispatchToProps)(Terminal)

export default TerminalWrapper