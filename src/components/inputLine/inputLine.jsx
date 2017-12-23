import React from 'react'

class InputLine extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return (
            <div className={`inputLine ${this.props.hidden ? 'hidden' : ''}`}>
                <div className="prefix">
                    <span className="location">~</span>
                    <span className="userType">$</span>
                </div>
                <div className={`content ${this.props.commandInput ? 'commandInputContent' : ''}`}>{this.props.content}</div>
            </div>
        )
    }
}

export default InputLine