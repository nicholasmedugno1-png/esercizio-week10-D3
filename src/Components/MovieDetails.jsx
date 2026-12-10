import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Spinner, Alert, Badge } from "react-bootstrap";
import { fetchOmdb } from "../FetchApi/OMDb";
import MyAlert from "./MyAlert";
import MyBadge from "./MyBadge";
import SectionComments from "./SectionComments";
import TrailerVideo from "./TrailerVideo";

function MovieDetails() {
    const { movieId } = useParams();
    const [details, setDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!movieId) return;

        const loadDetails = async () => {
            try {
                setIsLoading(true);
                setError(null);

                const data = await fetchOmdb(
                    `?i=${encodeURIComponent(movieId)}&plot=full`
                );
                setDetails(data);
            } catch (err) {
                setError(err.message || "Errore nel caricamento dei dettagli.");
            } finally {
                setIsLoading(false);
            }
        };

        loadDetails();
    }, [movieId]);

    if (isLoading) {
        return (
            <Container className="py-5 text-center">
                <Spinner animation="border" variant="danger" />
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="py-5">
                <MyAlert
                    text={error}
                    variant="danger"
                    onClose={() => setError(null)}
                />
                <Link to="/" className="btn btn-outline-light">
                    Torna alla Home
                </Link>
            </Container>
        );
    }

    return (
        <Container className="py-5 text-white">
            <Link to={-1} className="btn btn-outline-secondary mb-4">
                &larr; Torna indietro
            </Link>

            {details && (
                <Row className="g-4 align-items-start">
                    <Col xs={12} md={4} lg={3}>
                        <img
                            src={
                                details.Poster !== "N/A"
                                    ? details.Poster
                                    : "/img/placeholder.png"
                            }
                            alt={details.Title}
                            className="img-fluid rounded shadow w-100"
                        />
                    </Col>

                    <Col xs={12} md={8} lg={9}>
                        <h1 className="fw-bold mb-2">{details.Title}</h1>
                        <div className="d-flex flex-wrap gap-2 mb-3">
                            <MyBadge bg="danger">{details.Type?.toUpperCase()}</MyBadge>
                            <MyBadge bg="secondary">{details.Year}</MyBadge>

                            {details.Runtime !== "N/A" && (
                                <MyBadge bg="dark" className="border border-secondary">
                                    {details.Runtime}
                                </MyBadge>
                            )}

                            {details.imdbRating !== "N/A" && (
                                <MyBadge bg="warning" text="dark">
                                    IMDb {details.imdbRating}/10
                                </MyBadge>
                            )}
                        </div>

                        {details.Genre !== "N/A" && (
                            <p className="text-secondary mb-3">
                                <strong className="text-white">Genere:</strong> {details.Genre}
                            </p>
                        )}

                        <h5 className="mt-4">Trama</h5>
                        <p className="lead fs-6 text-light">
                            {details.Plot !== "N/A"
                                ? details.Plot
                                : "Trama non disponibile per questo titolo."}
                        </p>

                        <hr className="border-secondary my-4" />

                        {details.Director !== "N/A" && (
                            <p className="mb-1">
                                <strong>Regia:</strong> {details.Director}
                            </p>
                        )}
                        {details.Actors !== "N/A" && (
                            <p className="mb-1">
                                <strong>Cast:</strong> {details.Actors}
                            </p>
                        )}
                    </Col>
                    <Col xs={12} md={8} lg={9} className="mx-auto">
                        <hr className="border-secondary my-4" />
                        <TrailerVideo title={details.Title} year={details.Year} />
                    </Col>
                    <Col xs={12} md={8} lg={9} className="mx-auto">
                        <hr className="border-secondary my-4" />
                        <SectionComments  movieId={movieId} />
                    </Col>
                </Row>
            )}
        </Container>
    );
}

export default MovieDetails;