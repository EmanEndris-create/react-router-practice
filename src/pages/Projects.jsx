import useGetData from '../hooks/useGetData'
import ProjectCard from '../components/ProjectCard'
import './projects.css'

function Projects() {
  const data = useGetData("/projects.json");
  return (
    <div>
      <section className="page">
        <h1>Projects</h1>
        <div className="cards">
          {/* <ProjectCard title='Chatbot' description = 'React chatbot project.' />
          <ProjectCard title='Task Manager' description = 'Node + MySQL application.' />
          <ProjectCard title='Portfolio' description = 'Responsive personal website.' /> */}
          {data.map((project)=>(<ProjectCard 
              key={project.id}
              title={project.title}
              description={project.description} />))}
        </div>
      </section>
    </div>
  )
}

export default Projects
