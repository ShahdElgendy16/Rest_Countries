import { Form, Dropdown } from "react-bootstrap";
import { useSearchParams } from "react-router-dom";
import { useCountries } from "../Components/useCountries";
import Data from "./Data";

export default function Container() {
  const { countries, loading } = useCountries();
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("search") || "";
  const region = searchParams.get("region") || "";
  const setSearch = (value) => {setSearchParams({ search: value ,    region: region,});};
  const setRegion = (value) => {setSearchParams({ search: search ,    region: value,});};

  const countriesUpdate = countries.slice(1);

  const filteredCountries = countriesUpdate.filter((country) => {
    const matchesSearch = country.names.common
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRegion = region === "" || country.region === region;

    return matchesSearch && matchesRegion;
  });


  return (
    <div className="mt-5">
      {loading ? (
        <h1 className="text-center text-info">Loading Countries.......</h1>
      ) : (
        <div className="container">
          <div className="row">
            <div className="row d-flex justify-content-between">
              <Form
                className="bg-body-white  col-lg-2 col-md-6 col-12 mb-4"
                variant="light"
              >
                <Form.Control
                  type="text"
                  placeholder="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className=" mr-sm-2"
                />
              </Form>

                <Dropdown className="col-lg-2 col-md-6 col-12 ">
                  <Dropdown.Toggle
                    variant="light"
                    id="dropdown-basic"
                    className="rounded-0 mb-4 "
                  >
                    Filter By Region
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item onClick={() => setRegion("")}>
                      All
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setRegion("Africa")}>
                      Africa
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setRegion("Amircas")}>
                      Amircas
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setRegion("Europe")}>
                      Europe
                    </Dropdown.Item>
                    <Dropdown.Item onClick={() => setRegion("Asia")}>
                      Asia
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

            <div className="row">
              {filteredCountries.map((country) => (
                <div
                  className="col-lg-3 col-md-6 col-12 mb-4"
                  key={country.uuid}
                >
                  <Data country={country} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
