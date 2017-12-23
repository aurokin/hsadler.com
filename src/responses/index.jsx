import React from 'react'

class ResponseRouter extends React.Component {
    constructor(props) {
        super(props)

        this.findCorrectResponse = this.findCorrectResponse.bind(this)
    }

    findCorrectResponse(cmd) {
        switch(cmd.toLowerCase()) {
            default:
                return <Unknown/>
        }
    }

    render() {
        return this.findCorrectResponse(this.props.cmd)
    }
}

const Unknown = () => <div>If you are looking for guidance, 'help' will guide you!</div>

export default ResponseRouter