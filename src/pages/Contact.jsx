import './contact.css'

function Contact() {
  return (
    <div>
      <section className="page">
        <h1>Contact</h1>
        <input placeholder="Your Name" />
        <input placeholder="Email" />
        <textarea placeholder="Message"></textarea>
        <button>Send</button>
      </section>
    </div>
  )
}

export default Contact
