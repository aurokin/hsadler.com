import React from 'react'

class Projects extends React.Component {
    constructor(props) {
        super(props)

        this.projects = {
            "1": {}
        }

        this.findProject = this.findProject.bind(this)
    }

    findProject() {
        if (this.projects.hasOwnProperty(this.props.id)) {
            const project = this.projects[this.props.id]
            return <BlogPost content={project.content} date={project.date} title={project.title}/>
        } else {
            return <BlogSplash projects={this.projects}/>
        }
    }

    render() {
        return this.findProject()
    }
}

const ProjectsSplash = ({ projects }) => {
    const projects = Object.keys(projects)
        .map(index => ({ ...projects[index], id: index }))
        .map(project => <div key={project.title}>{project.id}) {project.title}</div>)

    return (
        <div>
            { projects }
            <div>Enter Project Id With Command, Example 'projects 1'</div>
        </div>
    )
}

export default Projects