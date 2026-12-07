import { Form, Row, Col } from "react-bootstrap";

const SearchBar = (props) => {
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  return (
    <Form className="mb-4" onSubmit={handleSubmit}>
      <Row>
        <Col xs={8}>
          <Form.Group controlId="query">
            <Form.Label>Cerca un libro</Form.Label>
            <Form.Control
              type="search"
              placeholder="Inserisci il titolo qui.."
              value={props.ricerca}
              onChange={(e) => props.onChangeRicerca(e.target.value)} // manda a booklist il testo scritto
            />
          </Form.Group>
        </Col>

        <Col xs={4}>
          <Form.Group controlId="prezzoMax">
            <Form.Label>Prezzo massimo</Form.Label>
            <Form.Select
            value={props.prezzoMax}
            onChange={(e) => props.onChangePrezzo(e.target.value)} // manda a booklist la scelta del select
            >
              <option value="tutti">Tutti</option>
              <option value="10">Fino a 10 €</option>
              <option value="15">Fino a 15 €</option>
              <option value="20">Fino a 20 €</option>
            </Form.Select>
          </Form.Group>
        </Col>
      </Row>
    </Form>
  );
};

export default SearchBar;