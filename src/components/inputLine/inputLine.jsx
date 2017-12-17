import React from 'react'

class InputLine extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return (
            <div className="inputLine">
                <div className="prefix">
                    <span className="location">~</span>
                    <span className="userType">$</span>
                </div>
                <div className="content commandInputContent">{this.props.content}</div>
            </div>
        )
    }
}

export default InputLine