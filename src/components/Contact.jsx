export default function Contact(props) {
  return (
    <div className="contacts">
      <article className="contact-card">
        <img src={props.image} alt="Baki" />
        <h3>{props.name}</h3>
        <div className="info-group">
          <img src="./src/pictures/phone-icon.jpeg" alt="phone-icon" />
          <p>{props.phoneNumber}</p>
        </div>
        <div className="info-group">
          <img src="./src/pictures/email-icon.png" alt="email-icon" />
          <p>{props.email}</p>
        </div>
      </article>
    </div>
  );
}
