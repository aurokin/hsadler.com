import React from 'react'
import Blog from '../blogs'
import FeelsBadMan from './feelsBadMan'
import Thinking from './thinking/thinking'
import Twiggle from './twiggle/twiggle'
import Splash from './splash/splash'

class ResponseRouter extends React.Component {
    constructor(props) {
        super(props)

        this.findCorrectResponse = this.findCorrectResponse.bind(this)

        this.responses = {
            "blog": <Blog/>,
            "feelsbadman": <FeelsBadMan/>,
            "'help'": <HelpTease/>,
            "splash": <Splash/>,
            "thinking": <Thinking/>,
            "twiggle": <Twiggle/>,
        }

        this.commands = [...Object.keys(this.responses), "cls", "clear", "help"].sort().join(" ")
    }

    findCorrectResponse() {
        if (this.props.cmd.toLowerCase() === "help") {
            return <Help commands={this.commands}/>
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

const Help = ({ commands }) => <div>Available Commands: { commands }</div>
const HelpTease = () => <div>You don't need the quotes 😉</div>
const Unknown = () => <div>If you are looking for guidance, 'help' will guide you!</div>

export default ResponseRouter