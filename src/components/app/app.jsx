import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'

class App extends React.Component {
    constructor(props) {
        super(props)

        this.recordInput = this.recordInput.bind(this)
    }

    componentWillMount() {
        document.addEventListener("keydown", this.recordInput, false)
    }
    
    componentWillUnmount() {
        document.removeEventListener("keydown", this.recordInput, false)
    }

    recordInput(e) {
        this.props.verifyInput(e.keyCode, e.key)
    }

    render() {
        return(
            <div className="terminal">
                { this.props.sentCommands.map((sentCommand, index) => <InputLine key={index} commandInput={false} content={sentCommand}/>) }
                <CommandInputWrapper/>
            </div>
        )
    }
}

export default App