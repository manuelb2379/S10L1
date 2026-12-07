import { Navbar, Nav, Container } from 'react-bootstrap'

/* barra di navigazione in alto */
const MyNav = () => {
  return (
    <Navbar expand='lg' bg='dark' data-bs-theme='dark'>
      <Container>
        <Navbar.Brand href='#'>EpiBooks</Navbar.Brand>
        <Navbar.Toggle aria-controls='menu-principale' /> {/* bottone hamburger su mobile */}
        <Navbar.Collapse id='menu-principale'>
          <Nav className='me-auto'>
            <Nav.Link href='#'>Home</Nav.Link>
            <Nav.Link href='#'>About</Nav.Link>
            <Nav.Link href='#'>Browse</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default MyNav
