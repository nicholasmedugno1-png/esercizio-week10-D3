import { Component } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { FaUser } from "react-icons/fa";
import { IoMdNotifications } from "react-icons/io";
import MyNav from "./MyNav";
import SearchBar from "./SearchBar";

class MyHeaders extends Component {
  render() {

    return (
      <Container fluid as="header" className="Myheader sticky-top">
        <Row className="align-items-center justify-content-between">
          <Col xs="auto">
            <MyNav />
          </Col>
          <Col 
            xs="12" md="auto"
            className="d-flex justify-content-start justify-content-md-end align-items-center gap-1 pb-3"
          >
            <SearchBar searchInput={this.props.searchInput} />
            <span className="mb-0 ms-2 icon">
              <strong>KIDS</strong>
            </span>
            <IoMdNotifications className="fs-4 icon" />
            <FaUser className="fs-6 icon" />
          </Col>
        </Row>
      </Container>
    );
  }
}

export default MyHeaders;