export default function Entry(props) {
  return (
    <article className="journal-entry">
      <div className="mt-fuji-image-container">
        <img
          className="mt-fuji-image"
          src={props.image.src}
          alt={props.image.alt}
        />
      </div>
      <div className="details">
        <img className="marker-image" src="./src/pictures/marker.png" alt="marker" />
        <span>{props.country}</span>
        <a href={props.googleMapsLink}>
          View on google maps
        </a>
        <h2>{props.feature}</h2>
        <p>{props.periodOfStay}</p>
        <p>
          {props.descriptionOfTheFeature}
        </p>
      </div>
    </article>
  );
}
