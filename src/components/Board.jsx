import { useState ,useEffect } from "react";
import ShowWin from "./ShowWin";
import Square from "./Square";
import WinnerCounter from "./WinnerCounter";

export default function Board() {

    const [squares, setSquares] = useState(Array(9).fill(null));// to create an array of 9 nulls
    const [isTurnX, setIsTurnX] = useState(true);
    const [winHistoryX, setWinHistoryX] = useState(0);
    const [winHistoryO, setWinHistoryO] = useState(0);

    const calculateWinner = () => {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ]

        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] !== null && squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return false;
    }

    const handleClick = (index) => {
        if (squares[index]) {//squares[index]!==null
            return;// to prevent overwriting a square that is already filled
        }
        // const squaresCopy = [...squares];
        const squaresCopy = squares.slice();// to create a shallow copy of the squares array
        squaresCopy[index] = isTurnX ? "X" : "O";
        // Alternative way:
        // if (isTurnX) {
        //     squaresCopy[index] = "X";
        // } else {
        //     squaresCopy[index] = "O";
        // }
        setSquares(squaresCopy);
        setIsTurnX(!isTurnX);
    }



    const winner = calculateWinner();

    // ✅ Update win history only when a new winner is found
    useEffect(() => {
        if (winner === "X") {
            setWinHistoryX((prev) => prev + 1);
        } else if (winner === "O") {
            setWinHistoryO((prev) => prev + 1);
        }
    }, [winner]);


    function playAgain() {
        setSquares(Array(9).fill(null));
        // setIsTurnX(true);
    }

    function reset() {
        setSquares(Array(9).fill(null));
        setWinHistoryX(0);
        setWinHistoryO(0);
        // setIsTurnX(true);
    }
    if (squares.every(square => square !== null) && !winner) {
        setSquares(Array(9).fill(null));
    }

    return (
        <>
        <button onClick={reset} style={{
                padding: "10px 20px",
                fontSize: "16px",
                backgroundColor: "#FFA500",
                border: "none",
                borderRadius: "5px",
                color: "var(--secondary-color)",
                marginTop: "20px"
            }
            }>Reset</button>
                
        <div className="board-Container">
            {
                winner ?

                    <>
                        <WinnerCounter x={winHistoryX} o={winHistoryO} />
                        <ShowWin winner={winner} playAgain={playAgain} />
                    </> :

                    <>
                        <WinnerCounter x={winHistoryX} o={winHistoryO} />
                        <div className="board-row">
                            <Square click={() => handleClick(0)} value={squares[0]} />
                            <Square click={() => handleClick(1)} value={squares[1]} />
                            <Square click={() => handleClick(2)} value={squares[2]} />
                        </div>
                        <div className="board-row">
                            <Square click={() => handleClick(3)} value={squares[3]} />
                            <Square click={() => handleClick(4)} value={squares[4]} />
                            <Square click={() => handleClick(5)} value={squares[5]} />
                        </div>
                        <div className="board-row">
                            <Square click={() => handleClick(6)} value={squares[6]} />
                            <Square click={() => handleClick(7)} value={squares[7]} />
                            <Square click={() => handleClick(8)} value={squares[8]} />
                        </div></>}
        </div>
        </>
    )
}