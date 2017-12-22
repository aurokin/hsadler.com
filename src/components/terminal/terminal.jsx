import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'

class Terminal extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        let display = []
        const sentCommands = this.props.sentCommands.map((sentCommand, index) => <InputLine key={index} commandInput={false} content={sentCommand}/>)
        const responses = this.props.responses.map((response, index) => <div key={index + sentCommands.length}>{response}</div>)

        sentCommands.forEach((sentCommand, index) => {
            display = [...display, sentCommand, responses[index]]
        })
        return(
            <div className="terminal">
                { display }
                <CommandInputWrapper/>
            </div>
        )
    }
}

export default Terminal