import React from 'react'
import BlogPost from './blogPost'
import HelloWorld from './helloWorld'

class Blog extends React.Component {
    constructor(props) {
        super(props)

        this.blogPosts = [
            HelloWorld
        ]

        this.findPost = this.findPost.bind(this)
    }

    findPost() {
        if (this.props.id === undefined || this.props.id === null || this.blogPosts[this.props.id] === undefined) {
            return <BlogSplash blogPosts={this.blogPosts}/>
        } else {
            const post = this.blogPosts[this.props.id]
            return <BlogPost content={post.content} date={post.date} title={post.title}/>
        }
    }

    render() {
        return this.findPost()
    }
}

const BlogSplash = ({ blogPosts }) => {
    const posts = blogPosts.map((blogPost, index) => (<div key={blogPost.title}>{index}) {blogPost.title}</div>))

    return (
        <div>
            { posts }
            <div>Enter Blog Id With Command, Example 'blog 1'</div>
        </div>
        
    )
}

export default Blog