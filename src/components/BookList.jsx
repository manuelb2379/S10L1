import { Component } from 'react'
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ButtonGroup,
} from 'react-bootstrap'
import fantasy from '../data/fantasy.json'
import SearchBar from './SearchBar'
import BookModal from './BookModal'

/* formatta i numeri come prezzi in euro all'italiana */
const euro = new Intl.NumberFormat('it-IT', {
  style: 'currency',
  currency: 'EUR',
})

/* griglia di card generata dal file json */
class BookList extends Component {
  state = {
    ordine: 'nessuno', // all'avvio i libri restano nell'ordine del json
    ricerca: '', // all'avvio non è stato cercato niente
    prezzoMax: 'tutti', // all'avvio si vedono tutti i prezzi
    libroSelezionato: null, // ultimo libro cliccato, resta evidenziato
    modaleAperta: false,
  }

  /* salva nello state il testo scritto nella barra */
  handleCambiaRicerca = (testo) => {
    this.setState({ ricerca: testo })
  }

  /* salva nello state il prezzo scelto nella select */
  handleCambiaPrezzo = (prezzo) => {
    this.setState({ prezzoMax: prezzo })
  }

  /* salva il libro cliccato e apre la modale */
  handleSelezionaLibro = (libro) => {
    this.setState({ libroSelezionato: libro, modaleAperta: true })
  }

  /* chiude la modale, il libro resta evidenziato */
  handleChiudiModale = () => {
    this.setState({ libroSelezionato: null, modaleAperta: false })
  }


  render() {
    const testoCercato = this.state.ricerca.toLowerCase() // minuscolo per ignorare le maiuscole

    /* tiene solo i libri che rispettano sia la ricerca sia il prezzo massimo */
    const libriFiltrati = fantasy.filter((libro) => {
      const titoloOk = libro.title.toLowerCase().includes(testoCercato) // testo in qualsiasi punto del titolo
      const prezzoOk =
        this.state.prezzoMax === 'tutti' ||
        libro.price <= Number(this.state.prezzoMax) // il value della select è una stringa
      return titoloOk && prezzoOk
    })

    const libriOrdinati = [...libriFiltrati] // copia, sort modificherebbe l'array originale

    if (this.state.ordine === 'titolo') {
      libriOrdinati.sort((a, b) => a.title.localeCompare(b.title))
    } else if (this.state.ordine === 'prezzoAsc') {
      libriOrdinati.sort((a, b) => a.price - b.price)
    } else if (this.state.ordine === 'prezzoDesc') {
      libriOrdinati.sort((a, b) => b.price - a.price)
    }

    return (
      <Container className='mb-4'>
        <SearchBar
          ricerca={this.state.ricerca}
          prezzoMax={this.state.prezzoMax}
          onChangeRicerca={this.handleCambiaRicerca}
          onChangePrezzo={this.handleCambiaPrezzo}
        />

        <div className='d-flex justify-content-start mb-4'>
          <ButtonGroup>
            <Button
              variant={this.state.ordine === 'titolo' ? 'dark' : 'outline-dark'} // pieno se è quello attivo
              onClick={() => this.setState({ ordine: 'titolo' })}
            >
              Titolo
            </Button>
            <Button
              variant={this.state.ordine === 'prezzoAsc' ? 'dark' : 'outline-dark'}
              onClick={() => this.setState({ ordine: 'prezzoAsc' })}
            >
              Prezzo ascendente
            </Button>
            <Button
              variant={this.state.ordine === 'prezzoDesc' ? 'dark' : 'outline-dark'}
              onClick={() => this.setState({ ordine: 'prezzoDesc' })}
            >
              Prezzo discendente
            </Button>
          </ButtonGroup>
        </div>

        <p className='text-muted'>
          {libriOrdinati.length}{' '}
          {libriOrdinati.length === 1 ? 'libro trovato' : 'libri trovati'}
        </p>

        <Row className='g-4'>
          {libriOrdinati.map((libro) => {
            const selezionato =
              this.state.libroSelezionato !== null &&
              this.state.libroSelezionato.asin === libro.asin // true solo per la card cliccata

            return (
              <Col xs={12} md={6} lg={4} xl={3} key={libro.asin}>
                <Card
                  className={selezionato ? 'h-100 border-danger border-3' : 'h-100'}
                  style={{ cursor: 'pointer' }} // manina al passaggio del mouse
                  onClick={() => this.handleSelezionaLibro(libro)} // salva il libro di questa card
                >
                  <Card.Img
                    variant='top'
                    src={libro.img}
                    alt={libro.title}
                    style={{ height: '350px', objectFit: 'cover' }} // copertine tutte alte uguali
                  />
                  <Card.Body className='d-flex flex-column'>
                    <Card.Title className='fs-6'>{libro.title}</Card.Title>
                    <Card.Text className='mt-auto'>
                      {euro.format(libro.price)}
                    </Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            )
          })}

        </Row>

        {this.state.modaleAperta && (
          <BookModal
            libro={this.state.libroSelezionato}
            onChiudi={this.handleChiudiModale}
          />
        )}

      </Container>
    )
  }
}

export default BookList