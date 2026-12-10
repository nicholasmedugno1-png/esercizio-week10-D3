// il btn ricerca una volta cliccato diventa un form di type search possibile chiuderlo con il tasto esc o perdendo il focus


import { Component } from "react";
import { Container } from "react-bootstrap";
import "./App.css";
import MyFooter from "./Components/ComponentsFixed/MyFooter";
import MyHeaders from "./Components/ComponentsFixed/MyHeaders";
import MyGallery from "./Components/MyGallery";
import MyHero from "./Components/ComponentsFixed/MyHero";

class App extends Component {
  state = {
    searchQuery: "",
  };

  updateSearchQuery = (query) => {
    this.setState({ searchQuery: query });
  };

  render() {
    const { searchQuery } = this.state;

    return (
      <>
        <MyHeaders searchInput={this.updateSearchQuery} />
        <MyHero />
        <Container fluid as="main">
          {searchQuery ? (
            <MyGallery
              key={`search-${searchQuery}`}
              title={`Risultati per "${searchQuery}"`}
              query={searchQuery}
            />
          ) : (
            <div key="home-galleries">
              <MyGallery title="Harry Potter" query="Harry Potter" limit={6} />
              <MyGallery
                title="Il Signore degli Anelli"
                query="Lord of the Rings"
                limit={6}
              />
              <MyGallery title="Avengers" query="Avengers" limit={6} />
            </div>
          )}
        </Container>
        <MyFooter />
      </>
    );
  }
}

export default App;