export default function WinnerCounter({x, o}) {
    return(
        <div className="winner-counter">
            <h2>X Wins: {x}   |   O Wins: {o}</h2>
        </div>
    )
}