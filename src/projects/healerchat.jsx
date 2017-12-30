import React from 'react'

const content = [
    <p key={1}>Healerchat.com is the main website for HC</p>,
    <p key={2}>HC is a WoW raiding guild on Burning Legion US</p>,
    <p key={3}>It features support for Blog Posts, Applications, Roster, and Recruitment</p>,
    <p key={4}>Backend: NodeJS, Express, Sequelize</p>,
    <p key={5}>Frontend: React, Redux, PivotalUI</p>,
    <p key={6}>Its Battle.net integration is notable</p>,
    <p key={7}>The site pulls character data from the Battle.net API</p>,
    <p key={8}>This data is used for applications, and the roster</p>,
]

const Healerchat = {
    code: "https://gitlab.com/hsadler/hc",
    content,
    title: "HealerChat.com",
    url: "http://healerchat.com",
}

export default Healerchat