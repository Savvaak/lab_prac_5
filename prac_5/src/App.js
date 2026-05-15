import './CSS/App.css';
import cars from './data.js';
import Table from './components/Table.js';
import Chart from './components/Chart.js';
import { useState } from 'react';

function App() {
  const [filtData, funcFiltData] = useState(cars);
  const funcFilter = (value) => {
    funcFiltData(value);
  }
  return (
    <div className="App">
       <h3>Список лучших автомобилей</h3>
       <Chart data={filtData} />
       <Table data={ cars } amountRows="10" pag="0" filtr={funcFilter} />
    </div>
  );
}

export default App;
