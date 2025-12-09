import { Container, Row, Col, Button } from "reactstrap";
import { Link } from "react-router-dom";

function Error() {
  return (
    <Container
      fluid
      className="vh-100 d-flex justify-content-center align-items-center overflow-hidden bg-dark text-white"
    >
      <Row className="text-center w-100">
        <Col>

          <h1 className="display-4 fw-bold">404 — Página não encontrada</h1>

          <p className="lead mb-4">
            Ops! Parece que você se perdeu por aqui 😢
          </p>

          <Link to="/">
            <Button color="primary" size="lg">
              Voltar para Home
            </Button>
          </Link>
        </Col>
      </Row>
    </Container>
  );
}

export default Error;
