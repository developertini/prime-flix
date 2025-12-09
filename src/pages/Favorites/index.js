import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import { Button, Card, CardBody, CardImg, CardTitle, Col, Container, Row } from "reactstrap"

function Favorites() {
  const [filmes, setFilmes] = useState([])

  useEffect(() => {
    const myList = JSON.parse(localStorage.getItem("@primeflix")) || []

    // Remove duplicados pelo id
    const uniqueList = Array.from(new Map(myList.map(filmes => [filmes.id, filmes])).values())
    setFilmes(uniqueList)
  }, [])

  function excluirFilme(id) {
    const filtrarFilmes = filmes.filter(item => item.id !== id)
    setFilmes(filtrarFilmes)

    localStorage.setItem("@primeflix", JSON.stringify(filtrarFilmes))
    toast.success("Filme removido com sucesso.")
  }

  return (
    <Container className="mt-5">
      <div className="mb-4 text-center">
        <h1>Meus Filmes Salvos</h1>

      {filmes.length === 0 && <span>Você não possui filmes salvos :/</span>}
      </div>

      <Row>
        {filmes.map((item, index) => (
          <Col key={`${item.id}-${index}`} xs="12" sm="6" md="4" className="mb-4">
            <Card className="shadow-sm rounded" style={{ maxWidth: "250px", margin: "0 auto" }}>
              
              {/* CAPA DO FILME */}
              <CardImg
                top
                width="100%"
                height="350px"
                style={{ objectFit: "cover" }}
                src={`https://image.tmdb.org/t/p/w500/${item.poster_path}`}
                alt={item.title}
                className="rounded-top"
              />

              <CardBody className="d-flex flex-column align-items-center text-center">
                <CardTitle tag="h6" className="fw-bold mb-3">{item.title}</CardTitle>

                <div className="d-flex gap-2 flex-wrap justify-content-center">
                  <Button
                    tag={Link}
                    to={`/film/${item.id}`}
                    color="primary"
                    className="fw-bold px-3 text-decoration-none"
                    size="sm"
                  >
                    Ver Detalhes
                  </Button>

                  <Button
                    color="danger"
                    className="fw-bold px-3"
                    size="sm"
                    onClick={() => excluirFilme(item.id)} // <-- passa o id corretamente
                  >
                    Excluir
                  </Button>
                </div>
              </CardBody>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}

export default Favorites
