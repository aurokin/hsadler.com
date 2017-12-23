import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'
import Responses from '../../responses'

class Terminal extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        const sentCommands = this.props.sentCommands.map(({ id, command }) => <InputLine key={id} commandInput={false} content={command}/>)
        const responses = this.props.sentCommands.map(({ id, command }) => Responses(command, id))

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