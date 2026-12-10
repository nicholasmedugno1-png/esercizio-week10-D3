import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "react-bootstrap";
import { FaTools } from "react-icons/fa";

function MyCard({ movie }) {
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        setImgError(false);
    }, [movie?.imdbID]);

    const handleImgError = () => {
        setImgError((prev) => (prev ? prev : true));
    };

    const hasPoster = movie?.Poster && movie.Poster !== "N/A" && !imgError;

    return (
        <Link
            to={`/details/${movie.imdbID}`}
            className="text-decoration-none d-block h-100"
        >
            <Card className="bg-dark border-0 h-100 movieCard">
                {hasPoster ? (
                    <Card.Img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="img-fluid rounded h-100"
                        onError={handleImgError}
                    />
                ) : (
                    <div className="d-flex flex-column justify-content-center align-items-center text-center text-white bg-dark border border-secondary rounded h-100 p-3">
                        <div className="fw-bold small mb-1">{movie.Title}</div>
                        <FaTools className="text-warning mb-2 fs-2" />
                        <small className="text-secondary">
                            Locandina non disponibile, ci stiamo lavorando
                        </small>
                    </div>
                )}
            </Card>
        </Link>
    );
}

export default MyCard;