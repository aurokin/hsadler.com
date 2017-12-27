import React from 'react'

const BlogPost = ({ content, date, title}) => (
    <div className="blogPost">
        { content }
        <div className="date">{ date }</div>
    </div>
)

export default BlogPost