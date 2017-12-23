import React from 'react'

export default (cmd, id) => {
    switch(cmd.toLowerCase()) {
        default:
            return <div key={`${id}r`}>Hiya!</div>
    }
}