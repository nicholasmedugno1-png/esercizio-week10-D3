import { Component } from "react";
import { Col, Container, Row, Spinner } from "react-bootstrap";
import { fetchOmdb } from "../FetchApi/OMDb";
import MyCard from "./MyCard";
import MyAlert from "./MyAlert";

class MyGallery extends Component {
  state = {
    movies: [],
    isLoading: false,
    error: null,
  };

  loadMovies = async () => {
    this.setState({ isLoading: true, error: null });

    try {
      const data = await fetchOmdb(`?s=${encodeURIComponent(this.props.query)}`);

      this.setState({
        movies: Array.isArray(data.Search) ? data.Search : [],
        isLoading: false,
      });
    } catch (err) {
      this.setState({
        movies: [],
        error: err.message || "Errore durante il caricamento",
        isLoading: false,
      });
    }
  };

  componentDidMount() {
    this.loadMovies();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.query !== this.props.query) {
      this.loadMovies();
    }
  }

  render() {
    const { movies, isLoading, error } = this.state;
    const { title, limit } = this.props;

    const visibleMovies =
      typeof limit === "number" && limit > 0
        ? movies.slice(0, limit)
        : movies;

    return (
      <Container fluid className=" text-white py-3">
        <h2 className="mb-3">{title}</h2>

        {isLoading && (
          <div className="d-flex justify-content-center my-4">
            <Spinner animation="border" variant="light" />
          </div>
        )}

        <MyAlert text={error} variant="warning" />

        {!isLoading && !error && (
          <Row xs={2} sm={3} md={4} lg={6} className="g-3">
            {visibleMovies.map((movie) => (
              <Col key={movie.imdbID}>
                <MyCard movie={movie} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    );
  }
}

export default MyGallery;