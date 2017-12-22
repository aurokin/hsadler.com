import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'
import Responses from '../../responses'

class Terminal extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        const sentCommands = this.props.sentCommands.map((sentCommand, index) => <InputLine key={index} commandInput={false} content={sentCommand}/>)
        const responses = this.props.sentCommands.map((sentCommand, index) => Responses(sentCommand))

        return(
            <div className="terminal">
                { sentCommands }
                { responses }
                <CommandInputWrapper/>
            </div>
        )
    }
}

export default Terminal