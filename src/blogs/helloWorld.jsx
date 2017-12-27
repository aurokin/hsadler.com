import React from 'react'
import BlogPost from './blogPost'

const content = [
    <p key={1}>Hey my name's Hunter Sadler and this is my first post</p>,
]

const HelloWorld = () => <BlogPost content={content} date="12/27/2017" title="Hello World"/>

export default HelloWorld