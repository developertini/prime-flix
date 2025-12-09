import { useEffect, useState } from "react";
import api from "../../services/api";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, CardBody, CardImg, CardTitle, Button } from "reactstrap";

function Home() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadFilmes() {
      const response = await api.get("movie/now_playing", {
        params: {
          api_key: "90462b3b892ee26607ae7897f53b2cf3",
          language: "pt-BR",
          page: 1,
        },
      });

      setFilmes(response.data.results.slice(0, 10));
      setLoading(false)
    }

    loadFilmes();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <h2>Carregando Filmes....</h2>
      </div>
    )
  }

  return (
    <Container className="mt-4">
      <Row>
        {filmes.map((filme) => (
          <Col
            key={filme.id}
            xs="12"
            sm="6"
            md="4" // 👉 3 filmes no desktop
            className="mb-4"
          >
            <Card className="h-100 shadow-sm">
              <CardImg top src={`https://image.tmdb.org/t/p/original/${filme.poster_path}`} alt={filme.title} className="img-fluid" />

              <CardBody className="d-flex flex-column">
                <CardTitle tag="h5" className="text-center mb-3">
                  {filme.title}
                </CardTitle>

                <Link to={`/film/${filme.id}`} className="mt-auto">
                  <Button color="primary" className="w-100">
                    Acessar
                  </Button>
                </Link>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Home;
