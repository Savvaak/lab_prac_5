import * as d3 from "d3"
import { useEffect, useMemo, useRef, useState } from "react"

const ChartDraw = (props) => {
    const chartRef = useRef(null);

    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);

    useEffect(() => {
        const svg = d3.select(chartRef.current);
        setWidth(parseFloat(svg.style('width')));
        setHeight(parseFloat(svg.style('height')));
    });

    const margin = {
        top: 10,
        bottom: 60,
        left: 40,
        right: 10
    };

    const boundsWidth = width - margin.left - margin.right;
    const boundsHeight = height - margin.top - margin.bottom;

    useEffect(() => {
        const svg = d3.select(chartRef.current);
        svg
            .append("rect")
            .attr("x", margin.left)
            .attr("y", margin.top)
            .attr("width", boundsWidth)
            .attr("height", boundsHeight)
            .style("fill", "lightgrey");
    });

    let mas = [];
    if (props.oy[0]) {
        for (let i of props.data) {
            mas.push(i.values[1]);
        }
    };

    if (props.oy[1]) {
        for (let i of props.data) {
            mas.push(i.values[0]);
        }
    };

    let [min, max] = d3.extent(mas);

    const scaleX = useMemo(() => {
        return d3
            .scaleBand()
            .domain(props.data.map(d => d.labelX))
            .range([0, boundsWidth])
    }, [props.data, boundsWidth]);

    const scaleY = useMemo(() => {
        return d3
            .scaleLinear()
            .domain([min * 0.85, max * 1.1])
            .range([boundsHeight, 0])
    }, [boundsHeight, min, max]);

    useEffect(() => {
        const svg = d3.select(chartRef.current);
        svg.selectAll("*").remove();

        // рисуем оси
        const xAxis = d3.axisBottom(scaleX);
        svg.append("g")
            .attr("transform", `translate(${margin.left}, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll("text")
            .style("text-anchor", "end")
            .attr("dx", "-.8em")
            .attr("dy", ".15em")
            .attr("transform", d => "rotate(-30)");

        const yAxis = d3.axisLeft(scaleY);
        svg.append("g")
            .attr("transform", `translate(${margin.left}, ${margin.top})`)
            .call(yAxis);
        if (props.type === "1") {
            if (props.oy[0]) {
                svg.selectAll(".dot-max")
                    .data(props.data)
                    .enter()
                    .append("circle")
                    .attr("class", "dot-max")
                    .attr("r", 5)
                    .attr("cx", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                    .attr("cy", d => scaleY(d.values[1]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "red")
            }

            if (props.oy[1]) {
                svg.selectAll(".dot-min")
                    .data(props.data)
                    .enter()
                    .append("circle")
                    .attr("class", "dot-min")
                    .attr("r", 3)
                    .attr("cx", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                    .attr("cy", d => scaleY(d.values[0]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "blue")
            }
        }
        else if (props.type === "2") {
            if (props.oy[0]) {
                svg .selectAll(".bar")
                    .data(props.data)
                    .enter()
                    .append("rect")
                    .attr("x", d => scaleX(d.labelX) + scaleX.bandwidth() / 2)
                    .attr("y", d => scaleY(d.values[1] ) )
                    .attr("width", scaleX.bandwidth() / 4)
                    .attr("height", d => height - 1.15 * margin.bottom - scaleY(d.values[1]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "red")
            }
            if (props.oy[1]) {
                    svg .selectAll(".bar")
                    .data(props.data)
                    .enter()
                    .append("rect")
                    .attr("x", d => scaleX(d.labelX) + scaleX.bandwidth() / 4)
                    .attr("y", d => scaleY(d.values[0] ) )
                    .attr("width", scaleX.bandwidth() / 4)
                    .attr("height", d => height - 1.15 * margin.bottom - scaleY(d.values[0]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "blue")
            }

        }

    }, [scaleX, scaleY, props.data, props.oy]);

    return (
        <svg ref={chartRef}> </svg>
    )
}
export default ChartDraw;