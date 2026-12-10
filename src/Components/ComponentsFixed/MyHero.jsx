import { Container, Form } from "react-bootstrap";
import { BsGrid3X3GapFill, BsGridFill } from "react-icons/bs";
function MyHero({ selectedGenre = "", onSelectGenre }) {
    return (
        <Container
            fluid
            as="section"
            className="d-flex align-self-center p-3 text-white bg-dark">
            <div className="d-flex align-items-center gap-3">
                <h2 className="mb-0 fs-3">TV Shows</h2>

                <Form.Select
                    size="sm"
                    aria-label="Genres"
                    value={selectedGenre}
                    onChange={(e) => onSelectGenre && onSelectGenre(e.target.value)}
                    className="w-auto rounded-0 bg-black text-white border-secondary shadow-none"
                >
                    <option value="">Genres</option>
                    <option value="Action">Action</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Horror">Horror</option>
                </Form.Select>
            </div>
            <div className="ms-auto d-flex gap-2">
                <BsGridFill className="icon" />
                <BsGrid3X3GapFill className="icon" />
            </div>
        </Container>
    );
}

export default MyHero;