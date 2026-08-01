import ProjectCard from '../components/ProjectCard'
import './home.css'

function Home() {
  function LearnBtn() {
    alert("Welcome to my portfolio!");
  }

  return (
    <>
      <section className="hero">
        <div className="hero-text">
            <h1>Hello, I'm Someone</h1>
            <p>
                A Software Engineering student passionate about Web Development.
            </p>
            <button onClick={LearnBtn}>
                Learn More
            </button>
        </div>

        <div className="hero-image">
          <img
            src="https://picsum.photos/400"
            alt="Profile" />
        </div>

      </section>

      <section className="services">
        <h2>What I Do</h2>
        <div className="cards">
          <ProjectCard title='Frontend' description = 'HTML CSS JavaScript React' />

          <ProjectCard title='Backend' description = 'Node Express PostgreSQL' />

          <ProjectCard title='UI Design' description = 'Responsive layouts and modern design.' />
        </div>

      </section>
    </>
  )
}

export default Home
