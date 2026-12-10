import { Component } from "react";
import { Button, Form, ListGroup, Spinner } from "react-bootstrap";
import { fetchComments, postComment, deleteComment } from "../FetchApi/EpiApi";
import MyAlert from "./MyAlert";

class SectionComments extends Component {
    state = {
        comments: [],
        commentText: "",
        rating: "5",
        isLoading: false,
        isSubmitting: false,
        error: "",
        successMsg: "",
    };

    successTimer = null;

    clearSuccessTimer = () => {
        if (this.successTimer) {
            clearTimeout(this.successTimer);
            this.successTimer = null;
        }
    };

    componentDidMount() {
        if (this.props.movieId) {
            this.loadComments();
        }
    }

    componentDidUpdate(prevProps) {
        if (prevProps.movieId !== this.props.movieId && this.props.movieId) {
            this.clearSuccessTimer();
            this.setState({ successMsg: "", error: "" });
            this.loadComments();
        }
    }

    componentWillUnmount() {
        this.clearSuccessTimer();
    }

    loadComments = async () => {
        this.setState({ isLoading: true, error: "" });

        try {
            const data = await fetchComments();
            const movieComments = Array.isArray(data)
                ? data.filter((item) => item.elementId === this.props.movieId)
                : [];

            this.setState({
                comments: movieComments,
                isLoading: false,
            });
        } catch (err) {
            this.setState({
                comments: [],
                error: err.message || "Errore durante il caricamento dei commenti",
                isLoading: false,
            });
        }
    };

    handleSubmit = async (e) => {
        e.preventDefault();
        const trimmed = this.state.commentText.trim();
        if (!trimmed || !this.props.movieId) return;

        this.clearSuccessTimer();
        this.setState({ isSubmitting: true, error: "", successMsg: "" });

        try {
            await postComment({
                comment: trimmed,
                rate: this.state.rating,
                elementId: this.props.movieId,
            });

            this.setState({
                commentText: "",
                rating: "5",
                isSubmitting: false,
                successMsg: "Commento inviato",
            });

            this.successTimer = setTimeout(() => {
                this.setState({ successMsg: "" });
            }, 4500);

            await this.loadComments();
        } catch (err) {
            this.setState({
                error: err.message || "Impossibile inviare il commento",
                isSubmitting: false,
            });
        }
    };

    handleDelete = async (commentId) => {
        this.setState({ error: "" });

        try {
            await deleteComment(commentId);

            this.setState((prevState) => ({
                comments: prevState.comments.filter((c) => c._id !== commentId),
            }));
        } catch (err) {
            this.setState({
                error: err.message || "Impossibile eliminare il commento",
            });
        }
    };

    render() {
        const {
            comments,
            commentText,
            rating,
            isLoading,
            isSubmitting,
            error,
            successMsg,
        } = this.state;

        return (
            <div className="bg-dark text-light rounded" data-bs-theme="dark">
                <MyAlert
                    text={error}
                    variant="danger"
                    onClose={() => this.setState({ error: "" })}
                />
                <MyAlert
                    text={successMsg}
                    variant="success"
                    onClose={() => {
                        this.clearSuccessTimer();
                        this.setState({ successMsg: "" });
                    }}
                />

                <Form onSubmit={this.handleSubmit} className="mb-4 bg-dark text-light p-5 ">
                    <Form.Group className="mb-3 myRating text-center" controlId="commentRating">
                        <Form.Label className="d-block">Voto</Form.Label>
                        {[1, 2, 3, 4, 5].map((num) => (
                            <Form.Check
                                key={num}
                                inline
                                type="radio"
                                name="ratingGroup"
                                id={`rating-${num}`}
                                label={num}
                                value={String(num)}
                                checked={rating === String(num)}
                                onChange={(e) => this.setState({ rating: e.target.value })}
                            />
                        ))}
                    </Form.Group>

                    <Form.Group className="mb-2" controlId="commentBody">
                        <Form.Label>Recensione</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={2}
                            className=" styleTextarea bg-dark text-light border-secondary"
                            placeholder="Scrivi il tuo commento..."
                            value={commentText}
                            onChange={(e) =>
                                this.setState({
                                    commentText: e.target.value,
                                    successMsg: "",
                                })
                            }
                        />
                    </Form.Group>

                    <Button
                        type="submit"
                        variant="danger"
                        size="sm"
                        disabled={isSubmitting || !commentText.trim()}
                    >
                        {isSubmitting ? "Invio..." : "Aggiungi commento"}
                    </Button>
                </Form>

                {isLoading ? (
                    <div className="text-center my-3">
                        <Spinner animation="border" size="sm" />
                    </div>
                ) : comments.length === 0 ? (
                    <p className="text-secondary small mb-0">
                        Nessun commento per questo film.
                    </p>
                ) : (
                    <ListGroup variant="flush">
                        {comments.map((c) => (
                            <ListGroup.Item
                                key={c._id}
                                className="bg-dark text-light border-secondary d-flex justify-content-between align-items-start gap-2"
                            >
                                <div>
                                    <div className="fw-bold">Voto: {c.rate}/5</div>
                                    <div>{c.comment}</div>
                                </div>
                                <Button
                                    type="button"
                                    variant="outline-danger"
                                    size="sm"
                                    onClick={() => this.handleDelete(c._id)}
                                >
                                    Elimina
                                </Button>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}
            </div>
        );
    }
}

export default SectionComments;