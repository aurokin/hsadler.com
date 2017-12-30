import React from 'react'

const content = [
    <p key={1}>HC Bot is a Discord Bot</p>,
    <p key={2}>Its primary purpose is to report new Applications from the HC Website</p>,
    <p key={3}>HC Bot can also read messages in certain channels and reply with pre-programmed responses</p>,
    <p key={4}>The HC website backend fills an amazon simple queue when ever a new application is submitted</p>,
    <p key={5}>Every 5 minutes it reads the queue, and then creates a message in a special application discord channel</p>,
]

const HcBot = {
    code: "https://gitlab.com/hsadler/hc-bot",
    content,
    title: "HC Bot",
    url: "#"
}

export default HcBot