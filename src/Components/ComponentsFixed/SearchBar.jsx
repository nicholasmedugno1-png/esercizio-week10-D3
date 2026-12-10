import { Component, createRef } from "react";
import { Button, Col, Form } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";

class SearchBar extends Component {
    state = {
        isOpen: false,
        query: "",
    };

    inputRef = createRef();

    openSearch = () => {
        this.setState({ isOpen: true }, () => {
            if (this.inputRef.current) {
                this.inputRef.current.focus();
            }
        });
    };

    closeSearch = () => {
        if (!this.state.query.trim()) {
            this.setState({ isOpen: false });
        }
    };

    updateInput = (e) => {
        const value = e.target.value;
        this.setState({ query: value });

        if (!value.trim() && this.props.searchInput) {
            this.props.searchInput("");
        }
    };

    updateKeyDown = (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (this.props.searchInput) {
                this.props.searchInput(this.state.query.trim());
            }
        } else if (e.key === "Escape") {
            this.setState({ query: "", isOpen: false }, () => {
                if (this.props.searchInput) {
                    this.props.searchInput("");
                }
            });
        }
    };

    render() {
        const { isOpen, query } = this.state;

        return (
            <Col xs="auto">
                {!isOpen ? (
                    <Button
                        type="button"
                        variant="link"
                        className="text-white p-1"
                        onClick={this.openSearch}
                        aria-label="Apri ricerca"
                    >
                        <FaSearch size={18} />
                    </Button>
                ) : (
                    <Form onSubmit={this.handleSubmit} role="search">
                        <Form.Control
                            ref={this.inputRef}
                            type="search"
                            placeholder="Cerca e premi Invio..."
                            className="search-input bg-dark text-white border-light"
                            value={query}
                            onChange={this.updateInput}
                            onKeyDown={this.updateKeyDown}
                            onBlur={this.closeSearch}
                        />
                    </Form>
                )}
            </Col>
        );
    }
}

export default SearchBar;