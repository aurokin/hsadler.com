import React from 'react'
import FeelsBadMan from './feelsBadMan'

class ResponseRouter extends React.Component {
    constructor(props) {
        super(props)

        this.findCorrectResponse = this.findCorrectResponse.bind(this)

        this.responses = {
            "abc": <Abc/>,
            "feelsbadman": <FeelsBadMan/>,
            "'help'": <HelpTease/>
        }
    }

    findCorrectResponse() {
        if (this.props.cmd.toLowerCase() === "help") {
            return <Help commands={Object.keys(this.responses).join(" ")}/>
        } else if (this.responses.hasOwnProperty(this.props.cmd.toLowerCase())) {
            return this.responses[this.props.cmd.toLowerCase()]
        } else {
            return <Unknown/>
        }
    }

    render() {
        return this.findCorrectResponse()
    }
}

const Abc = () => <div>Abcdefg</div>
const Help = ({ commands }) => <div>Available Commands: { commands }</div>
const HelpTease = () => <div>You don't need the quotes 😉</div>
const Unknown = () => <div>If you are looking for guidance, 'help' will guide you!</div>

export default ResponseRouter