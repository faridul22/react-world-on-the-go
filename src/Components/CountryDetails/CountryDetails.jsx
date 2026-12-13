import "./CountryDetails.css";

const CountryDetails = ({ country, id, isOpen }) => {
  const {
    name,
    region,
    population,
    area,
    continents,
    languages,
    currencies,
    cca3,
  } = country;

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
    <div className="country-card__extra-details" id={id} hidden={!isOpen}>
      <dl>
        {details.map(([label, value]) => (
          <div className="country-card__detail" key={label}>
            <dt>{label}</dt>
            <dd>{value || "Unavailable"}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default CountryDetails;
