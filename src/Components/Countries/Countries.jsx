import { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const [search, setSearch] = useState("");
  const [focusedCountryCode, setFocusedCountryCode] = useState(null);

  const normalizedSearch = search.trim().toLowerCase();

  const filteredCountries = countries.filter((country) => {
    const name = country.name.common.toLowerCase();
    const capitals = country.capital.capital.map((capital) =>
      capital.toLowerCase(),
    );

    return (
      name.includes(normalizedSearch) ||
      capitals.some((capital) => capital.includes(normalizedSearch))
    );
  });
  const hasFocusedCountry = filteredCountries.some(
    (country) => country.cca3.cca3 === focusedCountryCode,
  );

  const toggleCountryFocus = (countryCode, isBlurred) => {
    if (isBlurred) {
      setFocusedCountryCode(null);
      return;
    }

    setFocusedCountryCode((currentCode) =>
      currentCode === countryCode ? null : countryCode,
    );
  };

  return (
    <div>
      <h1>Available Countries: {countries.length}</h1>
      <input
        className="countries-search"
        type="search"
        aria-label="Search countries by name or capital"
        placeholder="Search by country or capital"
        value={search}
        onChange={(event) => {
          setSearch(event.target.value);
          setFocusedCountryCode(null);
        }}
      />
      {filteredCountries.length > 0 ? (
        <div
          className="countries-grid"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setFocusedCountryCode(null);
            }
          }}
        >
          {filteredCountries.map((country) => (
            <Country
              key={country.cca3.cca3}
              country={country}
              isFocused={country.cca3.cca3 === focusedCountryCode}
              isBlurred={
                hasFocusedCountry && country.cca3.cca3 !== focusedCountryCode
              }
              onFocus={toggleCountryFocus}
            />
          ))}
        </div>
      ) : (
        <p className="countries-empty">Unavailable country</p>
      )}
    </div>
  );
};

export default Countries;
