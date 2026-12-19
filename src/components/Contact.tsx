import { contact } from "../data/site";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container contact-grid">
        <div>
          <img
            className="contact-photo"
            src={`${process.env.PUBLIC_URL}/images/edgar-portrait.jpg`}
            alt="Edgar Tinkamanyire"
            width={112}
            height={112}
            loading="lazy"
          />
          <h2>Let's work together</h2>
          <p className="muted">
            Tell me about your project and I will reply with how I would approach it.
          </p>
          <ul className="contact-links">
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={contact.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://stackoverflow.com/users/6561907/edgar256"
                target="_blank"
                rel="noopener noreferrer"
              >
                Stack Overflow
              </a>
            </li>
            <li>
              <a
                href="https://www.codewars.com/users/Edgar256"
                target="_blank"
                rel="noopener noreferrer"
              >
                Codewars
              </a>
            </li>
            <li>
              <a
                href={`${process.env.PUBLIC_URL}/${contact.cv}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Download my CV
              </a>
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
