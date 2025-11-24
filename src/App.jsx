import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import { Col, Container, Row } from 'react-bootstrap'
import Table from './components/Table'
import Detail from './components/Detail'
import { Component } from 'react'

class App extends Component {
  state = {
    selected: '', // ma poi diventerà 'Uno", 'Due' oppure 'Tre'
  }

  // ora Table riceve lo stato di App come prop, ed è in grado di mostrare
  // questa informazione. Adesso tuttavia Table dovrebbe anche diventare
  // in grado di MODIFICARE lo stato contenuto in App, perchè il click
  // degli elementi della lista dovrebbe riflettere un cambiamento di "selected"

  // per permettere a Table di modificare lo stato di App, sarà necessario
  // dentro App creare una FUNZIONE in grado di farlo (con un setState) e
  // PASSARLA come PROP al componente Table

  changeAppState = (value) => {
    this.setState({
      selected: value,
    })
  }

  render() {
    return (
      <div className="App">
        <header className="App-header">
          <Container>
            <Row>
              <Col>
                <Table
                  selectedFromApp={this.state.selected} // "leggere"
                  changeAppState={this.changeAppState} // "scrivere"
                />
              </Col>
              <Col className="my-auto">
                <Detail
                  selectedFromApp={this.state.selected} // "leggere"
                />
              </Col>
            </Row>
          </Container>
        </header>
      </div>
    )
  }
}

export default App
