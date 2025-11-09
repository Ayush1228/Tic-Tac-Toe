
export default function Square(props) {
    return (
        <div
            className="square"
            onClick={props.click}
            style={{
                border: "1px solid var(--secondary-color)",
                height: "100px",
                width: "100px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}>
            <h5 style={{ color: "var(--secondary-color)" }}>{props.value}</h5>
        </div>
    );
}
