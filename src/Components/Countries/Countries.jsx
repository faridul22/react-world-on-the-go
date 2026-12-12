import { use, useState } from "react";
import Country from "../Country/Country";
import "./Countries.css";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const [search, setSearch] = useState("");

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

  return (
    <div>
      <h1>Available Countries: {countries.length}</h1>
      <input
        className="countries-search"
        type="search"
        aria-label="Search countries by name or capital"
        placeholder="Search by country or capital"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />
      {filteredCountries.length > 0 ? (
        <div className="countries-grid">
          {filteredCountries.map((country) => (
            <Country key={country.cca3.cca3} country={country} />
          ))}
        </div>
      ) : (
        <p className="countries-empty">Unavailable country</p>
      )}
    </div>
  );
};

export default Countries;
