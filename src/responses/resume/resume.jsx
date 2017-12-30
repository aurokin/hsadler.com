import React from 'react'
import ResumeSection from './resumeSection'

class Resume extends React.Component {
    constructor(props) {
        super(props)

        this.workSections = [
            {
                description: "Java / Groovy backend development, and React frontend development",
                name: "Shelter Insurance",
                position: "Software Developer 3",
                time: "April 2016 - Present",
            }, {
                description: "Frontend development with LAMP, WordPress, and jQuery (Mobile)",
                name: "University Of Missouri - Ellis Library",
                position: "Student Programmer",
                time: "May 2013 - May 2015",
            }, {
                description: "Helped customers find suitable computers for their needs, and trained new employees",
                name: "Best Buy",
                position: "Computer Sales Associate",
                time: "September 2009 - January 2012",
            }
        ]

        this.college = {
            description: "Programming focused degree from Mizzou's Engineering School",
            name: "University Of Missouri",
            position: "Bachelor of Science, Information Technology",
            time: "August 2011 - May 2016",
        }
    }

    render() {
        return (
            <div className="resume">
                <div className="opener">Before reading all the information, I specialize in Java (Spring Boot), Javascript (Express, React, Redux), and Lua (World of Warcraft)</div>
                <div className="title">Education</div>
                <ResumeSection { ...this.college } />
                <div className="title">Work</div>
                { this.workSections.map((workSection, index) => <ResumeSection key={index} { ...workSection }/>) }
                <div className="ps">For code examples, or contact information enter 'contactme', and for information about key projects enter 'projects'</div>
            </div>
        )
    }
}
    

export default Resume