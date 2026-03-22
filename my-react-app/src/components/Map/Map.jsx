import "./Map.css";

export default function Map() {
  return (
    <section className="map-section">
      <div className="map-container">
        <iframe
          title="Google Map"
          src="https://maps.google.com/maps?q=dehradun&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}