import { Container, Nav, Navbar, Row } from "react-bootstrap";

function MyNav() {
    return (
        <Navbar expand="md" bg="dark" data-bs-theme="dark" className="py-2">
            <Container className="d-flex align-items-center w-100">
                <div className="MyLogo flex-shrink-0">
                    <Navbar.Brand href="#home" className="py-0 me-0">
                        <img
                            className="w-100"
                            src="/img/Netflix-Logo.png"
                            alt="Netflix"
                            onClick={(e) => {
                                e.preventDefault();
                                window.location.href = "index.html";
                            }}
                        />
                    </Navbar.Brand>
                </div>

                <Navbar.Toggle
                    aria-controls="main-navbar"
                    className="shadow-none ms-auto"
                />

                <Navbar.Collapse id="main-navbar" className="w-100">
                    <Nav className="me-auto">
                        <Nav.Link href="#Home">Home</Nav.Link>
                        <Nav.Link href="#TVShows">TV Shows</Nav.Link>
                        <Nav.Link href="#Movies">Movies</Nav.Link>
                        <Nav.Link href="#RecentlyAdded">Recently Added</Nav.Link>
                        <Nav.Link href="#MyList">My List</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default MyNav;