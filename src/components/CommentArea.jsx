import { Component } from 'react'
import { Spinner, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'
import CommentList from './CommentList'
import AddComment from './AddComment'

/* sezione laterale con le recensioni del libro selezionato */
class CommentArea extends Component {
  state = {
    commenti: [],
    caricamento: false, // all'avvio nessun libro, quindi nessuna get
    errore: '', // errore della get
    erroreElimina: '', // errore della delete, l'elenco resta visibile
  }

  /* chiede all'api i commenti del libro selezionato */
  caricaCommenti = async () => {
    this.setState({ caricamento: true, errore: '', erroreElimina: '' })

    try {
      const risposta = await fetch(COMMENTS_URL + this.props.libro.asin, {
        headers: authHeaders(),
      })

      if (risposta.status === 401) {
        throw new Error('Token non valido o scaduto, controlla il file .env')
      }
      if (!risposta.ok) {
        throw new Error('Errore nel caricamento delle recensioni')
      }

      const dati = await risposta.json()
      this.setState({ commenti: dati, caricamento: false })
    } catch (errore) {
      this.setState({ errore: errore.message, caricamento: false })
    }
  }

  /* elimina il commento con questo id dopo la conferma */
  eliminaCommento = async (idCommento) => {
    if (!window.confirm('Vuoi eliminare questa recensione?')) return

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

      this.caricaCommenti()
    } catch (errore) {
      this.setState({ erroreElimina: errore.message })
    }
  }

  componentDidMount() {
    if (this.props.libro !== null) {
      this.caricaCommenti()
    }
  }

  /* quando cambia il libro selezionato ricarica i commenti */
  componentDidUpdate(prevProps) {
    const asinPrima = prevProps.libro !== null ? prevProps.libro.asin : null
    const asinAdesso = this.props.libro !== null ? this.props.libro.asin : null

    if (asinAdesso !== asinPrima && asinAdesso !== null) {
      this.caricaCommenti()
    }
  }

  render() {
    if (this.props.libro === null) {
      return <p className="text-muted mb-0">Seleziona un libro per visualizzarne le recensioni..</p>
    }

    return (
      <div>
        <h5 className="fs-6 mb-3">{this.props.libro.title}</h5>
        <h6>Recensioni</h6>

        {this.state.caricamento && (
          <div className="text-center my-3">
            <Spinner animation="border" />
          </div>
        )}

        {this.state.errore && <Alert variant="danger">{this.state.errore}</Alert>}

        {this.state.erroreElimina && (
          <Alert variant="warning">{this.state.erroreElimina}</Alert>
        )}

        {!this.state.caricamento && !this.state.errore && (
          <CommentList
            commenti={this.state.commenti}
            onElimina={this.eliminaCommento}
          />
        )}

        <AddComment
          elementId={this.props.libro.asin}
          onCommentoAggiunto={this.caricaCommenti}
        />
      </div>
    )
  }
}

export default CommentArea