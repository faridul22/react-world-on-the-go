import { useId } from "react";
import CountryDetails from "../CountryDetails/CountryDetails";
import "./Country.css";

const Country = ({ country, isFocused, isBlurred, onFocus }) => {
  const detailsId = useId();
  const { name, flags, capital, cca3 } = country;
  const countryCode = cca3.cca3;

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
      <CountryDetails
        country={country}
        id={detailsId}
        isOpen={isFocused}
      />
    </article>
  );
};

export default Country;
