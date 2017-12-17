import { connect } from 'react-redux'
import App from '../components/app/app'
import { verifyInput } from '../actions'

const mapStateToProps = state => ({})

const mapDispatchToProps = dispatch => ({
    verifyInput: (code, input) => dispatch(verifyInput(code, input)),
})

const TerminalWrapper = connect(mapStateToProps, mapDispatchToProps)(App)

export default TerminalWrapper