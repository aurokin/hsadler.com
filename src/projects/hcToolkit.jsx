import React from 'react'

const content = [
    <p key={1}>HC Toolkit is HC's WoW Raiding Addon</p>,
    <p key={2}>The Addon is coded in Lua on top of Ace3</p>,
    <p key={3}>It maintains group information, like each players unit ID, name, class, and spec</p>,
    <p key={4}>This makes it easy to add additional boss modules without re-writing boilerplate code like you typically would with custom WeakAuras</p>,
    <p key={5}>Some notable uses are Maiden Soak Assignments, Avatar Soak Assignments, KJ Soak Tracking, and Argus Burst / Bomb Marking</p>,
    <p key={6}>So far Antorus has not required much custom code!</p>
]

const HcToolkit = {
    code: "https://gitlab.com/hsadler/hc-toolkit",
    content,
    title: "HC Toolkit",
    url: "https://www.curseforge.com/wow/addons/hctoolkit"
}

export default HcToolkit