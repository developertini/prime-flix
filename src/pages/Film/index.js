import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";
import { Container, Row, Col, Button } from "reactstrap";
import { toast } from "react-toastify";

function Film() {
  const { id } = useParams();
  const navigation = useNavigate()

  const [filme, setFilme] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFilme() {
      await api
        .get(`/movie/${id}`, {
          params: {
            api_key: "90462b3b892ee26607ae7897f53b2cf3",
            language: "pt-BR",
          },
        })
        .then((response) => {
          setFilme(response.data);
          setLoading(false);
        })
        .catch(() => {
          console.log("Filme Não Encontrado");
          navigation("/", { replace: true });
          return;
        });
    }

    loadFilme();

    return () => {
      console.log("Componente Foi Desmontado");
    };
  }, [navigation, id]);

  function salvarFilme() {
    const myList = localStorage.getItem("@primeflix");

    let filmesSalvos = JSON.parse(myList) || [];

    const hasFilme = filmesSalvos.some( (filmesSalvos) => filmesSalvos.id === filme.id)

    if (hasFilme) {
        toast.warn("Esse filme já está na lista!")
        return
    }

    filmesSalvos.push(filme);
    localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));
    toast.success("Filme salvo com sucesso.")
  }


  if (loading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <h2>Carregando detalhes...</h2>
      </div>
    );
  }

  return (
    <Container className="mt-5">
      <Row className="justify-content-center align-items-center">
        {/* COLUNA DA IMAGEM */}
        <Col xs="12" md="5" className="text-center mb-4 mb-md-0">
          <h1 className="fw-bold mb-3 text-md-start text-center">{filme.title}</h1>

          <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title} className="img-fluid rounded shadow" />
        </Col>

        {/* COLUNA DO TEXTO */}
        <Col xs="12" md="5">
          <h3 className="fw-semibold text-md-start text-center mb-2">Sinopse</h3>

          {/* Classe CSS personalizada */}
          <p className="sinopse-text text-md-start text-center">{filme.overview}</p>

          {/* bloco: avaliação + botões */}
          <div className="d-flex flex-column flex-md-row align-items-center gap-3 mt-4">
            <strong className="avaliacao-text">⭐ {filme.vote_average} / 10</strong>

            <div className="d-flex gap-2">
              
              <Button
                color="primary"
                className="fw-bold px-4 text-dark"
                onClick={salvarFilme}
              >
                Salvar
              </Button>

              
              <Button
                color="danger"
                className="fw-bold px-4 trailer-hover "
              >
                <a className="text-decoration-none text-dark" target="blank" rel="external" href={`https://youtube.com/results?search_query=${filme.title} Trailer`}>
                  Trailer
                </a>
              </Button>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Film;
