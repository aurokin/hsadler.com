import React from 'react'
import InputLine from '../inputLine/inputLine'

class App extends React.Component {
    constructor(props) {
        super(props)
    }

    render() {
        return(
            <div className="terminal">
                <InputLine/>
            </div>
        )
    }
}

export default App