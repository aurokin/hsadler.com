import React from 'react'

const Project = ({ content, title }) => (
    <div className="project">
        <div className="title">{ title }</div>
        { content }
    </div>
)

export default Project