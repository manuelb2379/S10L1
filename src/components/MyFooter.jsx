import { Container } from 'react-bootstrap'

const MyFooter = () => {
    return(
        <footer className='bg-dark text-light py-3 mt-4'>
            <Container className='text-center'>
                <p className='mb-0'>
                    <strong>EPICODE</strong> - Copyright {new Date().getFullYear()} 
                </p>
            </Container>
        </footer>
    )
}

export default MyFooter