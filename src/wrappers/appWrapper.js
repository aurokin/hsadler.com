import { connect } from 'react-redux'
import App from '../components/app/app'
import { refocus } from '../actions'

const mapStateToProps = state => ({})

const mapDispatchToProps = dispatch => ({
    refocus: () => dispatch(refocus()),
})

const AppWrapper = connect(mapStateToProps, mapDispatchToProps)(App)

export default AppWrapper