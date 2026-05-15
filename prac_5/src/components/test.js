const Fun = (props) => {
    const a = Number(props.a);
    const b = Number(props.b);

    return (
            <div>
                значение 1 -  {a}
                значение 2 -  {b}
                сумма - {a + b}
            </div>
    )
}

export default Fun;