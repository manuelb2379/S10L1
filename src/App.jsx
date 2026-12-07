import { Component } from 'react'
import { Container, Row, Col } from 'react-bootstrap'
import './App.css'
import MyNav from './components/MyNav'
import Welcome from './components/Welcome'
import MyFooter from './components/MyFooter'
import BookList from './components/BookList'
import CommentArea from './components/CommentArea'

class App extends Component {
  state = {
    libroSelezionato: null, // nessun libro all'avvio
  }

  /* click su una card, salva il libro */
  handleSelezionaLibro = (libro) => {
    this.setState({ libroSelezionato: libro })
  }

  /* click fuori da libri e recensioni, toglie la selezione */
  handleDeseleziona = () => {
    this.setState({ libroSelezionato: null })
  }

  render() {
    return (
      <div className="d-flex flex-column min-vh-100" onClick={this.handleDeseleziona}>
        <MyNav />
        <main className="flex-grow-1">
          <Welcome />

          <Container>
            <Row>
              {/* colonna dei libri */}
              <Col xs={12} md={8} onClick={(e) => e.stopPropagation()}>
                <BookList
                  libroSelezionato={this.state.libroSelezionato}
                  onSelezionaLibro={this.handleSelezionaLibro}
                />
              </Col>

              {/* colonna delle recensioni */}
              <Col xs={12} md={4} className="mb-4" onClick={(e) => e.stopPropagation()}>
                <div
                  className="sticky-top border rounded p-3 bg-body"
                  style={{ top: '1rem', maxHeight: 'calc(100vh - 2rem)', overflowY: 'auto' }}
                >
                  <CommentArea libro={this.state.libroSelezionato} />
                </div>
              </Col>
            </Row>
          </Container>
        </main>
        <MyFooter />
      </div>
    )
  }
}

export default App