import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'

class Terminal extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        const sentCommands = this.props.sentCommands.map((sentCommand, index) => <InputLine key={index} commandInput={false} content={sentCommand}/>)

        return(
            <div className="terminal">
                { sentCommands }
                <CommandInputWrapper/>
            </div>
        )
    }
}

export default Terminal