import Card from "react-bootstrap/Card";
import { Link } from "react-router";

export default function Data({ country }) {
  if (!country) return null;
  return (
    <Link
      to={`/${country.uuid}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <Card className='country-card w-100 h-100'
        style={{ cursor: "pointer" }}>
        <Card.Img src={country.flag.url_png} alt={country.names.common} />

        <Card.Body>
          <Card.Title>{country.names.common}</Card.Title>

          <Card.Text>Population: {country.population}</Card.Text>

          <Card.Text>Region: {country.region}</Card.Text>

          <Card.Text>Capital: {country.capitals?.[0]?.name || "N/A"}</Card.Text>
        </Card.Body>
      </Card>
    </Link>
  );
}
