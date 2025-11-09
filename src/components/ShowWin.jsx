export default function ShowWin({winner, playAgain}) {

    return (
        <div className="show-win">
            <h1 style={{ color: "var(--secondary-color)" }}>Winner is {winner}</h1>
            <button onClick={playAgain} style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "#FFA500",
                border: "none",
                borderRadius: "5px",
                color: "var(--secondary-color)",
                marginTop: "20px"
            }
            }>play Again</button>
        </div>
    )
}