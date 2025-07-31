import '../css/MovieCard.css';
function MovieCard({movie})
{
    function onfavclick()
    {
        alert("clicked")
    }
    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img src={movie.url} alt={movie.title}></img>   
                <div className='movie-overlay'>      
                    <button className="favorite-btn" onClick={onfavclick}>*</button>
                </div>
            </div>
        <div className="movie-info">
                <h1>{movie.title}</h1>
                <p>{movie.releasedate}</p>
            </div>
        </div>
    )
}

export default MovieCard