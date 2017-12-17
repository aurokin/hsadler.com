import React from 'react'

class InputLine extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return (
            <div className="inputLine">
                <div className="prefix">
                    <span>~ </span>
                    <span>$</span>
                </div>
            </div>
        )
    }
}

export default InputLine