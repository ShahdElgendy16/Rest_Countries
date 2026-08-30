import { Navbar, Container, Button } from "react-bootstrap";

export default function Nav_bar({darkMode, setDarkMode}) {

  return (
    <div>
      <Navbar className=" navbar">
        <Container>
          <Navbar.Brand className="ms-2 fw-bold">Where is the world?</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse className="justify-content-end me-3">
            <Navbar.Text>
              <Button onClick={() => setDarkMode(!darkMode)} className='bg-light text-dark'>
                {darkMode ? "Light Mode" : "Dark Mode"}
              </Button>
            </Navbar.Text>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </div>
  );
}
