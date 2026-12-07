import { ListGroup, Button } from 'react-bootstrap'

/* elenco delle recensioni ricevute da bookmodal */
const CommentList = (props) => {
  if (props.commenti.length === 0) {
    return <p className='text-muted'>Nessuna recensione per questo libro</p> // libro senza commenti
  }

  return (
    <ListGroup className='mb-4'>
      {props.commenti.map((commento) => (
        <ListGroup.Item key={commento._id}>
          <div className='d-flex justify-content-between'>
            <span>{commento.comment}</span>
            <strong>Voto: {commento.rate}/5</strong>
          </div>
          <div className='d-flex justify-content-between align-items-center mt-1'>
            <small className='text-muted'>{commento.author}</small>
            <Button
              variant='outline-danger'
              size='sm'
              onClick={() => props.onElimina(commento._id)} // manda a bookmodal l'id da eliminare
            >
              Elimina ❌
            </Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList