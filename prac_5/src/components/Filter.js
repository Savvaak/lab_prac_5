const Filter = (props) => {
    const handleSubmit = (event) => {
        event.preventDefault();

        // создаем словарь со значениями полей формы
        const filterField = {
            "Название": event.target["structure"].value.toLowerCase(),
            "Страна": event.target["type"].value.toLowerCase(),
            "Модель двигателя": event.target["country"].value.toLowerCase(),
            "Год": [event.target["year_from"].value, event.target["year_to"].value],
            "Объём двигателя": [event.target["height_from"].value, event.target["height_to"].value],
            "Разгон": [event.target["runaway_from"].value, event.target["runaway_to"].value]
        };

        //фильтруем данные по значениям всех полей формы
        const textKeys = ["Название", "Страна", "Модель двигателя"];
        let arr = props.fullData;
        for (const key of textKeys) {
            arr = arr.filter(item =>
                item[key].toLowerCase().includes(filterField[key]));
        }

        const numKeys = ["Год", "Объём двигателя", "Разгон"];
        for (const key of numKeys) {
            arr = arr.filter(item =>
                (item[key] >= filterField[key][0] || filterField[key][0] === "") &&
                (item[key] <= filterField[key][1] || filterField[key][1] === ""));
        }

        //передаем родительскому компоненту новое состояние - отфильтрованный массив
        props.filtering(arr);
        props.filtr(arr);
    }
    const handleReset = (event) => {
        props.filtering(props.fullData);
        props.filtr(props.fullData);
    }
    return (
        <form onSubmit={handleSubmit}>
            <p>
                <label>Название:</label>
                <input name="structure" type="text" />
            </p>
            <p>
                <label>Страна:</label>
                <input name="type" type="text" />
            </p>
            <p>
                <label>Модель двигателя:</label>
                <input name="country" type="text" />
            </p>
            <p>
                <label>Год от:</label>
                <input name="year_from" type="number" />
            </p>
            <p>
                <label>Год до:</label>
                <input name="year_to" type="number" />
            </p>
            <p>
                <label>Объём двигателя от:</label>
                <input name="height_from" type="number" />
            </p>
            <p>
                <label>Объём двигателя до:</label>
                <input name="height_to" type="number" />
            </p>
            <p>
                <label>Разгон от:</label>
                <input name="runaway_from" type="number" />
            </p>
            <p>
                <label>Разгон до:</label>
                <input name="runaway_to" type="number" />
            </p>
            <p>
                <button type="submit">Фильтровать</button>
                <button type="reset" onClick={handleReset}>Очистить фильтр</button>
            </p>
        </form>
    )
}

export default Filter;