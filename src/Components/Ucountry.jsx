import { useNavigate, useParams } from "react-router-dom";
import Card from "react-bootstrap/Card";
import { useCountries } from "../Components/useCountries";
import { Button } from "react-bootstrap";
export const Ucountry = () => {
  const { id } = useParams();
  const { countries, loading } = useCountries();
  const navigate = useNavigate();
  const country = countries.find((country) => country.uuid === id);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!country) {
    return <h1>Country not found</h1>;
  }

  const borderCountries = countries.filter((c) =>
    country.borders.includes(c.codes.alpha_3),
  );
  console.log(country.borders);
  return (
    <div className="container mt-5">
      <Card className="country-card w-25">
        <Card.Img src={country.flag.url_png} alt={country.names.common} />

        <Card.Body>
          <Card.Title>{country.names.common}</Card.Title>

          <Card.Text>Population: {country.population}</Card.Text>

          <Card.Text>Region: {country.region}</Card.Text>

          <Card.Text>Capital: {country.capitals?.[0]?.name || "N/A"}</Card.Text>
        </Card.Body>
      </Card>
      <Button onClick={() => navigate("/")} className="mt-4 bg-light text-dark">
        Back to Home
      </Button>

      <h5>Border Countries:</h5>

      {borderCountries.map((border) => (
        <Button  className="mt-4 bg-light text-dark border-0" key={border.uuid} onClick={() => navigate(`/${border.uuid}`)}>
          {border.names.common}
        </Button>
      ))}
    </div>
  );
};
