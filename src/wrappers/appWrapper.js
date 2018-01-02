import { connect } from 'react-redux'
import App from '../components/app/app'
import { verifyInput } from '../actions'

const mapStateToProps = state => ({})

const mapDispatchToProps = dispatch => ({})

const AppWrapper = connect(mapStateToProps, mapDispatchToProps)(App)

export default AppWrapper