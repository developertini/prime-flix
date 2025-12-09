import {
  Navbar,
  NavbarBrand,
  Nav,
  NavItem,
  Button,
} from "reactstrap";

function Header() {
  return (
    <Navbar color="dark" dark expand="md" className="px-4">
      <NavbarBrand href="/">Prime Flix</NavbarBrand>

      <Nav className="ms-auto" navbar>
        <NavItem>
          <Button color="light" href="/favorites">
            Meus Filmes
          </Button>
        </NavItem>
      </Nav>
    </Navbar>
  );
}

export default Header;
