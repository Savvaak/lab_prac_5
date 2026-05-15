import { useState } from "react";
import ChartDraw from "./ChartDraw";
import * as d3 from 'd3';

const Chart = (props) => {
    const [ox, setOx] = useState("Страна");
    const [oy, setOy] = useState([true, false]);
    const [type, setType] = useState("1");
    const [oyError, setOyError] = useState(false);
    const handleSubmit = (event) => {
        event.preventDefault();
        const oy1 = event.target["oy"][0].checked;
        const oy2 = event.target["oy"][1].checked;
        if (oy1 || oy2) {
            setOx(event.target["ox"].value); 
            setOy([oy1, oy2]);
            setType(event.target["type"].value);
        } else {
            setOyError(true);
        }
    }
    const createArrGraph = (data, key) => {
        const groupObj = d3.group(data, d => d[key]);
        let arrGraph = [];
        for (let entry of groupObj) {
            let minMax = d3.extent(entry[1].map(d => d['Объём двигателя']));
            arrGraph.push({ labelX: entry[0], values: minMax });
        }
        if (key === 'Год') {
            arrGraph.sort((a, b) => a.labelX - b.labelX);
            return arrGraph;
        }
        return arrGraph;
    }
    const refreshError = () => setOyError(false);
    return (
        <>  
            <h4>Визуализация</h4>
            <form onSubmit={handleSubmit}>
                <p>Значение по оси OX:</p>
                <div>
                    <input type="radio" name="ox" value="Страна" defaultChecked={ox === "Страна"} />
                    Страна
                    <br />
                    <input type="radio" name="ox" value="Год" />
                    Год
                </div>
                <p> Значение по оси OY </p>
                <div>
                    <input type="checkbox" name="oy" defaultChecked={oy[0] === true} onChange={ () => refreshError()}/>
                    Максимальный объем двигателя <br />
                    <input type="checkbox" name="oy" onChange={ () => refreshError()}/>
                    Минимальная объем двигателя
                </div>
                <label> Тип диаграммы <br />
                    <select name="type">
                        <option value="1">Точечная диаграмма</option>
                        <option value="2">Гистограмма</option>
                    </select>
                </label>
                <p>
                    <button type="submit">Построить </button>
                </p>
            </form>
            {oyError ? (
                <div style={{ color: 'red'}}>
                    Выберите хотя бы одно значение по оси OY
                </div>
            ) : (
                <ChartDraw data={createArrGraph(props.data, ox)} oy={oy} type={type} />
            )}
        </>
    )
}
export default Chart;