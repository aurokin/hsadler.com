import React from 'react'
import TerminalWrapper from '../../wrappers/terminalWrapper'

class App extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return(
            <div className="appWrapper" onClick={this.props.refocus}>
                <TerminalWrapper/>
            </div>
        )
    }
}

export default App