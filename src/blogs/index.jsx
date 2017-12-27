import React from 'react'
import HelloWorld from './helloWorld'

class Blog extends React.Component {
    constructor(props) {
        super(props)

        this.blogPosts = [
            <HelloWorld/>
        ]

        this.findPost = this.findPost.bind(this)
    }

    findPost() {
        if (this.props.id === undefined || this.props.id === null || this.blogPosts[this.props.id] === undefined) {
            return <BlogSplash blogPosts={this.blogPosts}/>
        } else {
            return this.blogPosts[this.props.id]
        }
    }

    render() {
        return this.findPost()
    }
}

const BlogSplash = ({ blogPosts }) => <div>Enter Blog Id With Command, Example 'blog 1'</div>

export default Blog