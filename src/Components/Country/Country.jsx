import { useId } from "react";
import "./Country.css";

const Country = ({ country, isFocused, isBlurred, onFocus }) => {
  const detailsId = useId();
  const {
    name,
    flags,
    capital,
    region,
    population,
    area,
    continents,
    languages,
    currencies,
    cca3,
  } = country;
  const countryCode = cca3.cca3;

  const details = [
    ["Official name", name.official],
    ["Region", region?.region],
    ["Population", population?.population?.toLocaleString()],
    [
      "Area",
      area?.area != null ? `${area.area.toLocaleString()} km²` : undefined,
    ],
    ["Continents", continents?.continents?.join(", ")],
    ["Languages", Object.values(languages?.languages ?? {}).join(", ")],
    [
      "Currencies",
      Object.values(currencies?.currencies ?? {})
        .map(({ name: currencyName }) => currencyName)
        .join(", "),
    ],
    ["Country code", cca3?.cca3],
  ];

  return (
    <article
      className={`country-card${isFocused ? " country-card--focused" : ""}${isBlurred ? " country-card--blurred" : ""}`}
    >
      <button
        className="country-card__toggle"
        type="button"
        aria-expanded={isFocused}
        aria-controls={detailsId}
        onClick={() => onFocus(countryCode, isBlurred)}
      >
        <img
          className="country-card__flag"
          src={flags.flags.png}
          alt={`${name.common} flag`}
        />
        <div className="country-card__details">
          <span className="country-card__name" role="heading" aria-level="2">
            {name.common}
          </span>
          <p>Capital: {capital?.capital?.[0] ?? "Unavailable"}</p>
        </div>
        <span
          className={`country-card__arrow${isFocused ? " is-expanded" : ""}`}
          aria-hidden="true"
        />
      </button>
      <div
        className="country-card__extra-details"
        id={detailsId}
        hidden={!isFocused}
      >
        <dl>
          {details.map(([label, value]) => (
            <div className="country-card__detail" key={label}>
              <dt>{label}</dt>
              <dd>{value || "Unavailable"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
};

export default Country;
