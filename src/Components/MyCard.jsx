import { Component } from "react";
import { Card, Modal } from "react-bootstrap";
import { FaTools } from "react-icons/fa";
import SectionComments from "./SectionComments";
import { RiNetflixFill } from "react-icons/ri";
class MyCard extends Component {
    state = {
        selected: false,
        imgError: false,
    };

    open = () => {
        this.setState({ selected: true });
    };

    close = () => {
        this.setState({ selected: false });
    };

    handleImgError = () => {
        if (!this.state.imgError) {
            this.setState({ imgError: true });
        }
    };

    componentDidUpdate(prevProps) {
        if (
            prevProps.movie?.imdbID !== this.props.movie?.imdbID &&
            this.state.imgError
        ) {
            this.setState({ imgError: false });
        }
    }

    render() {
        const { movie } = this.props;
        const hasPoster =
            movie.Poster && movie.Poster !== "N/A" && !this.state.imgError;

        return (
            <>
                <Card
                    className={
                        "bg-dark border-0 h-100 movieCard" +
                        (this.state.selected ? " selected" : "")

                    }
                    onClick={this.open}
                >
                    {hasPoster ? (
                        <Card.Img
                            src={movie.Poster}
                            alt={movie.Title}
                            className="img-fluid rounded h-100"
                            onError={this.handleImgError}
                        />
                    ) : (
                        <div
                            className="d-flex flex-column justify-content-center align-items-center text-center text-white bg-dark border border-secondary rounded h-100 p-3"
                        >

                            <div className="fw-bold small mb-1">{movie.Title}</div>
                            <FaTools className="text-warning mb-2 fs-2" />
                            <small className="text-secondary">
                                Locandina non disponibile, ci stiamo lavorando
                            </small>
                        </div>
                    )}
                </Card>

                {this.state.selected && (
                    <Modal
                        show={this.state.selected}
                        onHide={this.close}
                        centered
                        scrollable
                        data-bs-theme="dark"
                    >
                        <Modal.Header
                            closeButton
                            className="bg-dark text-white border-secondary"
                        >
                            <Modal.Title className="fs-5 d-flex align-items-center gap-2">
                                <RiNetflixFill className="text-danger" />
                                <span>{movie.Title}</span>
                            </Modal.Title>
                        </Modal.Header>

                        <Modal.Body className="bg-dark text-white">
                            <div className="d-flex flex-column flex-sm-row gap-3 mb-3">
                                {hasPoster ? (
                                    <img
                                        src={movie.Poster}
                                        alt={movie.Title}
                                        className="rounded"
                                        style={{ width: "140px", objectFit: "cover" }}
                                        onError={this.handleImgError}
                                    />
                                ) : (
                                    <div
                                        className="d-flex flex-column justify-content-center align-items-center text-center bg-dark border border-secondary rounded p-2"
                                        style={{ width: "140px", minHeight: "200px" }}
                                    >
                                        <FaTools size={22} className="text-warning mb-2" />
                                        <div className="fw-bold small mb-1">{movie.Title}</div>
                                        <small className="text-secondary">
                                            Copertina in arrivo
                                        </small>
                                    </div>
                                )}

                                <div>
                                    <p className="mb-1">
                                        <strong>Titolo:</strong> {movie.Title}
                                    </p>
                                    <p className="mb-1">
                                        <strong>Anno:</strong> {movie.Year}
                                    </p>
                                    <p className="mb-1 text-capitalize">
                                        <strong>Tipo:</strong> {movie.Type}
                                    </p>
                                </div>
                            </div>

                            <hr className="border-secondary" />
                            <SectionComments movieId={movie.imdbID} />
                        </Modal.Body>
                    </Modal>
                )}

            </>
        );
    }
}

export default MyCard;