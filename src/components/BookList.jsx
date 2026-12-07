import { Component } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ButtonGroup,
} from "react-bootstrap";
import fantasy from "../data/fantasy.json";
import SearchBar from "./SearchBar";

/* formatta i numeri come prezzi in euro all'italiana */
const euro = new Intl.NumberFormat("it-IT", {
  style: "currency",
  currency: "EUR",
});

/* griglia di card generata dal file json */
class BookList extends Component {
  state = {
    ordine: "nessuno", // all'avvio i libri restano nell'ordine del json
    ricerca: "",
    prezzoMax: "tutti",
  };

  handleChangeRicerca = (testo) => {
    this.setState({ ricerca: testo });
  };

  handleChangePrezzo = (prezzo) => {
    this.setState({ prezzoMax: prezzo });
  };
  /* RENDER FATTO DA FABIO MOLTO PIÙ COMPATTO
  
  render(){
        let datiFiltrati = [...dati]
       switch(this.state.filter){
        case 'titolo' : datiFiltrati.sort((a,b)=> a.title.localeCompare(b.title))
        break
        case 'crescente': datiFiltrati.sort((a,b)=>a.price - b.price)
        break
        case'decrescente': datiFiltrati.sort((a,b)=>b.price - a.price )
        break
       }
    return <Container>
        <Button className={this.state.filter == 'titolo' && 'btn btn-dark'} onClick={()=>this.setFilter('titolo')}>Titolo</Button>
        <Button className={this.state.filter == 'crescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('crescente')}>Prezzo Cresente</Button>
        <Button className={this.state.filter == 'decrescente' && 'btn btn-dark'}  onClick={()=>this.setFilter('decrescente')}>Prezzo Decresente</Button>
            <Row >
                    {datiFiltrati.map(d=>{
                        return <Col  key={d.asin} className="my-3" sm={12} md={6} lg={3} >
                         <Card>
                        <Card.Img className="img-fluid w-50" variant="top" src={d.img} />
                        <CardBody>
                        <CardTitle>{d.title}</CardTitle>
                        <CardText>{d.price}</CardText>
                        </CardBody>
                        </Card>
                </Col>
                    })}
            </Row>
    </Container>
    }
} */

  render() {
    const testoCercato = this.state.ricerca.toLowerCase(); // minuscolo per ignorare le maiuscole

    const libriFiltrati = fantasy.filter((libro) => {
      const titoloOk = libro.title.toLowerCase().includes(testoCercato);
      const prezzoOk =
        this.state.prezzoMax === "tutti" ||
        libro.price <= Number(this.state.prezzoMax); // il value della select è una stringa
      return titoloOk && prezzoOk;
    });

    const libriOrdinati = [...libriFiltrati]; // copia, sort modificherebbe l'array originale

    if (this.state.ordine === "titolo") {
      libriOrdinati.sort((a, b) => a.title.localeCompare(b.title));
    } else if (this.state.ordine === "prezzoAsc") {
      libriOrdinati.sort((a, b) => a.price - b.price);
    } else if (this.state.ordine === "prezzoDesc") {
      libriOrdinati.sort((a, b) => b.price - a.price);
    }
    return (
      <Container className="mb-4">
        <SearchBar
          ricerca={this.state.ricerca}
          prezzoMax={this.state.prezzoMax}
          onChangeRicerca={this.handleChangeRicerca}
          onChangePrezzo={this.handleChangePrezzo}
        />
        <div className="d-flex justify-content-start mb-4">
          <ButtonGroup>
            <Button
              variant={this.state.ordine === "titolo" ? "dark" : "outline-dark"} // pieno se è quello attivo
              onClick={() => this.setState({ ordine: "titolo" })}
            >
              Titolo
            </Button>
            <Button
              variant={
                this.state.ordine === "prezzoAsc" ? "dark" : "outline-dark"
              }
              onClick={() => this.setState({ ordine: "prezzoAsc" })}
            >
              Prezzo ascendente
            </Button>
            <Button
              variant={
                this.state.ordine === "prezzoDesc" ? "dark" : "outline-dark"
              }
              onClick={() => this.setState({ ordine: "prezzoDesc" })}
            >
              Prezzo discendente
            </Button>
          </ButtonGroup>
        </div>

        <p className="text-muted">
          {libriOrdinati.length}{" "}
          {libriOrdinati.length === 1 ? "libro trovato" : "libri trovati"}
        </p>

        <Row className="g-4">
          {libriOrdinati.map((libro) => (
            <Col xs={12} md={6} lg={4} xl={3} key={libro.asin}>
              {" "}
              <Card className="h-100">
                <Card.Img
                  variant="top"
                  src={libro.img}
                  alt={libro.title}
                  style={{ height: "350px", objectFit: "cover" }} // copertine tutte alte uguali
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-6">{libro.title}</Card.Title>
                  <Card.Text className="mt-auto">
                    {euro.format(libro.price)}
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    );
  }
}

export default BookList;
