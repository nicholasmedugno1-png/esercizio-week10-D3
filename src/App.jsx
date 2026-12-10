import { Component } from "react";
import { Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import "./App.css";
import MyFooter from "./Components/ComponentsFixed/MyFooter";
import MyHeaders from "./Components/ComponentsFixed/MyHeaders";
import MyGallery from "./Components/MyGallery";
import MyHero from "./Components/ComponentsFixed/MyHero";
import MsgErrorUrl from "./Components/MsgErrorUrl";
import MovieDetails from "./Components/MovieDetails";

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

        <Container fluid as="main">
          <Routes>
           
            <Route
              path="/"
              element={
                <>
                  <MyHero />
                  {searchQuery ? (
                    <MyGallery
                      key={`search-${searchQuery}`}
                      title={`Risultati per "${searchQuery}"`}
                      query={searchQuery}
                    />
                  ) : (
                    <div key="home-galleries">
                      <MyGallery
                        title="Harry Potter"
                        query="Harry Potter"
                        limit={6}
                      />
                      <MyGallery
                        title="Il Signore degli Anelli"
                        query="Lord of the Rings"
                        limit={6}
                      />
                      <MyGallery
                        title="Avengers"
                        query="Avengers"
                        limit={6}
                      />
                    </div>
                  )}
                </>
              }
            />


            <Route
              path="/tv-shows"
              element={
                <>
                  <MyHero />
                  <div key="tv-galleries">
                    <MyGallery
                      title="Serie TV"
                      query="Breaking Bad"
                      limit={6}
                    />
                    <MyGallery
                      query="Stranger Things"
                      limit={6}
                    />
                    <MyGallery
                      query="Game of Thrones"
                      limit={6}
                    />
                  </div>
                </>
              }
            />
            <Route
              path="/Movie"
              element={
                <>
                  <MyHero />
                  <div key="movies-galleries">
                    <MyGallery
                      title="Film"
                      query="Batman"
                      limit={6}
                    />
                    <MyGallery
                      query="harry potter"
                      limit={6}
                    />
                    <MyGallery
                      query="hunger games"
                      limit={6}
                    />
                  </div>
                </>
              }
            />

<Route path="/details/:movieId" element={<MovieDetails />} />

            <Route
              path="*"
              element={
                <MsgErrorUrl />
              }
            />
          </Routes>
        </Container>

        <MyFooter />
        </>
    );
  }
}

export default App;