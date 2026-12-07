import { Component } from 'react'
import { Modal, Spinner, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'
import CommentList from './CommentList'
import AddComment from './AddComment'

/* modale con le recensioni del libro cliccato */
class BookModal extends Component {
  state = {
    commenti: [], // all'avvio nessun commento
    caricamento: true, // si parte subito con la get
    errore: '', // errore della get
    erroreElimina: '', // separato, così l'elenco resta visibile
  }

  /* chiede all'api i commenti di questo libro */
  caricaCommenti = async () => {
    this.setState({ caricamento: true, errore: '' })

    try {
      const risposta = await fetch(COMMENTS_URL + this.props.libro.asin, {
        headers: authHeaders(), // il token per l'autorizzazione
      })

      if (risposta.status === 401) {
        throw new Error('Token non valido o scaduto, controlla il file .env')
      }
      if (!risposta.ok) {
        throw new Error('Errore nel caricamento delle recensioni')
      }

      const dati = await risposta.json() // trasforma la risposta in un array di commenti
      this.setState({ commenti: dati, caricamento: false })
    } catch (errore) {
      this.setState({ errore: errore.message, caricamento: false })
    }
  }
  /* elimina il commento con questo id dopo la conferma */
  eliminaCommento = async (idCommento) => {
    if (!window.confirm('Vuoi eliminare questa recensione?')) return // annullato dall'utente

    this.setState({ erroreElimina: '' })

    try {
      const risposta = await fetch(COMMENTS_URL + idCommento, {
        method: 'DELETE',
        headers: authHeaders(),
      })

      if (risposta.status === 401) {
        throw new Error('Puoi eliminare solo le tue recensioni, oppure il token è scaduto')
      }
      if (!risposta.ok) {
        throw new Error('Errore durante la cancellazione della recensione')
      }

      this.caricaCommenti() // ricarica l'elenco senza il commento eliminato
    } catch (errore) {
      this.setState({ erroreElimina: errore.message })
    }
  }

  /* parte appena la modale compare */
  componentDidMount() {
    this.caricaCommenti()
  }

  render() {
    return (

      <Modal
        show={true} // sempre aperta, booklist la crea solo quando serve
        onHide={this.props.onChiudi} // x, tasto esc o click fuori chiudono la modale
        centered
>
        <Modal.Header closeButton>
          <Modal.Title className='fs-5'>{this.props.libro.title}</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <h6>Recensioni</h6>

          {this.state.caricamento && (
            <div className='text-center my-3'>
              <Spinner animation='border' />
            </div>
          )}

          {this.state.errore && (
            <Alert variant='danger'>{this.state.errore}</Alert>
          )}

          {this.state.erroreElimina && (
            <Alert variant='warning'>{this.state.erroreElimina}</Alert>
          )}

          {!this.state.caricamento && !this.state.errore && (
            <CommentList
              commenti={this.state.commenti}
              onElimina={this.eliminaCommento}
            />
          )}

          <AddComment
            elementId={this.props.libro.asin}
            onCommentoAggiunto={this.caricaCommenti} // dopo la post rifà la get
          />
        </Modal.Body>
      </Modal>
    )
  }
}

export default BookModal