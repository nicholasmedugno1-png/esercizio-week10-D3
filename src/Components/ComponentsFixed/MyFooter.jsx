import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";

const currentYear = new Date().getFullYear();

const MyFooter = () => {
    return (
        <Container fluid
            as='footer'>
            <Container className="text-muted">
                <Row >
                    <Col sm={12} className="d-flex gap-2 ms-2 mb-2">
                        <a href="#" className="text-secondary fs-5" aria-label="Facebook">
                            <FaFacebook />
                        </a>
                        <a href="#" className="text-secondary fs-5" aria-label="Facebook">
                            <FaInstagram />
                        </a>
                        <a href="#" className="text-secondary fs-5" aria-label="Facebook">
                            <FaTwitter />
                        </a>
                        <a href="#" className="text-secondary fs-5" aria-label="Facebook">
                            <FaYoutube />
                        </a>
                    </Col>
                </Row>
                <Row className="justify-content-center justify-content-around">
                    <Col sm={12} md={3}>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-decoration-none text-secondary">Audio and Subtitles</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Media Center</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Privacy</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Contact us</a></li>
                        </ul>
                    </Col>
                    <Col sm={12} md={3}>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-decoration-none text-secondary">Audio Description</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Investor Relations</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Legal Notices</a></li>
                        </ul>
                    </Col>
                    <Col sm={12} md={3}>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-decoration-none text-secondary">Help Center</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Jobs</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Cookie Preferences</a></li>
                        </ul>
                    </Col>
                    <Col sm={12} md={2}>
                        <ul className="list-unstyled">
                            <li><a href="#" className="text-decoration-none text-secondary">Gift Cards</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Terms of Use</a></li>
                            <li><a href="#" className="text-decoration-none text-secondary">Corporate Information</a></li>
                        </ul>
                    </Col>
                </Row>
                <Row className="mb-2">
                    <Col xs={12}>
                        <button className="btn rounded-0 border-secondary text-secondary">Service Code</button>
                    </Col>
                </Row>
                <Row>
                    <Col xs={12}>
                        <p className="text-secondary">© 1997 - {currentYear} Netflix, inc</p>
                    </Col>
                </Row>
            </Container>
        </Container>
    )
}

export default MyFooter
