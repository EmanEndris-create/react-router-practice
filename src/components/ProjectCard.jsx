import './projectCard.css'

function ProjectCard({title, description}) {
  return (
    <div>
      <div className="card">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}

export default ProjectCard
