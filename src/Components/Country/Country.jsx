import "./Country.css";

const Country = ({ country }) => {
  const { name, flags, capital } = country;

  return (
    <article className="country-card">
      <img
        className="country-card__flag"
        src={flags.flags.png}
        alt={`${name.common} flag`}
      />
      <div className="country-card__details">
        <h2 className="country-card__name">{name.common}</h2>
        <p>Capital: {capital.capital[0] ?? "Unavailable"}</p>
      </div>
    </article>
  );
};

export default Country;
