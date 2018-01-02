import { connect } from 'react-redux'
import InputLine from '../components/inputLine/inputLine'
import { currentCommandStringSelector } from '../selectors'
import { newInput, submitInput } from '../actions'

const mapStateToProps = state => ({
    commandInput: true,
    content: currentCommandStringSelector(state),
})

const mapDispatchToProps = dispatch => ({
    submitInput: () => dispatch(submitInput()),
    updateInput: e => dispatch(newInput(e.target.value))
})

const CommandInputWrapper = connect(mapStateToProps, mapDispatchToProps)(InputLine)

export default CommandInputWrapper