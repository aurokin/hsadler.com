import React from 'react'
import CommandInputWrapper from '../../wrappers/commandInputWrapper'
import InputLine from '../inputLine/inputLine'
import ResponseRouter from '../../responses'

class Terminal extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        const display = []
        this.props.sentCommands.forEach(({ id, command }) => {
            display.push(<InputLine key={id} commandInput={false} content={command}/>)
            display.push(<ResponseRouter key={`${id}r`} cmd={command}/>)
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