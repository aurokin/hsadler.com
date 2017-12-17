import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'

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
                <CommandInputWrapper/>
            </div>
        )
    }
}

export default App