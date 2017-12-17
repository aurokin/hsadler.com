import { connect } from 'react-redux'
import InputLine from '../components/inputLine/inputLine'
import { currentCommandStringSelector } from '../selectors'

const mapStateToProps = state => ({
    commandInput: true,
    content: currentCommandStringSelector(state),
})

const mapDispatchToProps = dispatch => ({
    verifyInput: (code, input) => dispatch(verifyInput(code, input)),
})

const CommandInputWrapper = connect(mapStateToProps, mapDispatchToProps)(InputLine)

export default CommandInputWrapper