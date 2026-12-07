import { Component } from 'react'
import { Form, Button, Alert } from 'react-bootstrap'
import { COMMENTS_URL, authHeaders } from '../config'

/* form per scrivere e salvare una nuova recensione */
class AddComment extends Component {
  state = {
    comment: '', // testo della recensione
    rate: '5', // voto scelto nella select
    invio: false, // true mentre aspettiamo la risposta della post
    errore: '',
  }

  /* manda la recensione all'api con la post */
  handleSubmit = async (e) => {
    e.preventDefault() // blocca il ricaricamento della pagina
    this.setState({ invio: true, errore: '' })

    try {
      const risposta = await fetch(COMMENTS_URL, {
        method: 'POST',
        headers: {
          ...authHeaders(), // header con il token
          'Content-Type': 'application/json', // i dati sono in formato json
        },
        body: JSON.stringify({
          comment: this.state.comment,
          rate: Number(this.state.rate), // il value della select è una stringa
          elementId: this.props.elementId, // asin del libro
        }),
      })

      if (risposta.status === 401) {
        throw new Error('Token non valido o scaduto, controlla il file .env')
      }
      if (!risposta.ok) {
        throw new Error('Errore nel salvataggio della recensione')
      }

      this.setState({ comment: '', rate: '5', invio: false }) // svuota il form
      this.props.onCommentoAggiunto() // bookmodal ricarica i commenti
    } catch (errore) {
      this.setState({ errore: errore.message, invio: false })
    }
  }

  render() {
    return (
      <Form onSubmit={this.handleSubmit}>
        <h6>Lascia una recensione</h6>

        <Form.Group className='mb-3' controlId='commento'>
          <Form.Label>Commento</Form.Label>
          <Form.Control
            as='textarea' // campo su più righe
            rows={3}
            required // non si può inviare vuoto
            value={this.state.comment}
            onChange={(e) => this.setState({ comment: e.target.value })}
          />
        </Form.Group>

        <Form.Group className='mb-3' controlId='voto'>
          <Form.Label>Voto</Form.Label>
          <Form.Select
            value={this.state.rate}
            onChange={(e) => this.setState({ rate: e.target.value })}
          >
            <option value='1'>1</option>
            <option value='2'>2</option>
            <option value='3'>3</option>
            <option value='4'>4</option>
            <option value='5'>5</option>
          </Form.Select>
        </Form.Group>

        {this.state.errore && (
          <Alert variant='danger'>{this.state.errore}</Alert>
        )}

        <Button type='submit' variant='dark' disabled={this.state.invio}>
          {this.state.invio ? 'Invio in corso...' : 'Invia recensione'}
        </Button>
      </Form>
    )
  }
}

export default AddComment