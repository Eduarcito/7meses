import Card from "./Card";
import "./css/Row.css";

function Row({ title, movies }) {
        return (
        <div className="row">
            <h2>{title}</h2>

            <div className="row-posters">
            {movies.map((movie) => (
                <Card key={movie.id} movie={movie} />
            ))}
            </div>
        </div>
    );
}

export default Row;