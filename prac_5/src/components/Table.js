import TableHead from './TableHead.js';
import Sort from './Sort.js';
import TableBody from './TableBody.js';
import Filter from './Filter.js';
import { useState } from "react";

/*
   компонент, выводящий на страницу таблицу с пагинацией
   пропсы:
      data - данные для таблицы в виде массива объектов
*/

const Table = (props) => {

    //количество страниц разбиения таблицы
    const [activePage, setActivePage] = useState("1");
    const [filteredData, setFilteredData] = useState(props.data);
    const [dataTable, setDataTable] = useState(props.data);
    const updateDataTable = (value) => setDataTable(value);
    const updateFilteredData = (value) => {
        setFilteredData(value);
        setDataTable(value);
    };

    const n = Math.ceil(dataTable.length / props.amountRows);

    const changeActive = (event) => {
        setActivePage(event.target.innerHTML);
    };

    // массив с номерами страниц
    const arr = Array.from({ length: n }, (v, i) => i + 1);

    //формируем совокупность span с номерами страниц
    const pages = (props.pag === "1") ? 
    arr.map((item, index) =>
            <span
                key={index}
                className={(index === activePage - 1) ? "page-number" : "page-number.active"}
                onClick={changeActive}
            > {item} </span>
        )
    :[];

    const pagination = (props.pag === "1") ? <TableBody body={dataTable} amountRows={props.amountRows} numPage={activePage} /> : <TableBody body={dataTable} amountRows={dataTable.length} numPage="1" />

    const fields = ["Название", "Страна", "Модель двигателя", "Год", "Объём двигателя", "Разгон"];
    
    const headKeys = props.data && props.data.length ? Object.keys(props.data[0]) : [];

    return (
        <>
            <Sort data={ dataTable } filteredData={ filteredData } columns={ headKeys } sorting={ updateDataTable } changePage={ setActivePage } />
            <h4>Фильтры</h4>
            <Filter filtering={updateFilteredData} data={dataTable} fullData={props.data} filtr={props.filtr}/>

            <table>
                <TableHead head={Object.keys(props.data[0])} />
                {pagination}
            </table>
            <div>
                {pages}
            </div>
        </>
    )
}

export default Table;