import React from 'react'
import ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { applyMiddleware, compose, createStore } from 'redux'
import thunk from 'redux-thunk'
import TerminalWrapper from './wrappers/terminalWrapper'
import Reducers from './reducers'
require('./components/app/app.scss')

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose
const store = createStore(Reducers, composeEnhancers(applyMiddleware(thunk)))

ReactDOM.render(<Provider store={store}><TerminalWrapper/></Provider>, document.getElementById("app"))