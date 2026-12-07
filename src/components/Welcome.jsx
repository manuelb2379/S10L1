import { Container, Alert } from 'react-bootstrap'

/* benvenuto che sta sotto la nav */
const Welcome = () => {
    return (
        <Container className='my-4'>
            <Alert className='text-center'>
                <h1>Benvenuto in EpiBooks!</h1>
                <p className='mb=0'>Il catalogo di libri Fantasy</p>
            </Alert>
        </Container>
    )
}

export default Welcome