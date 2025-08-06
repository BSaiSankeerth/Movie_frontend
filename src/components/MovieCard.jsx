import '../css/MovieCard.css';
import { useMovieContext } from '../contexts/MovieContext';
function MovieCard({movie})
{
    const {isFavorite,addToFavorites,removeFromFavorites}=useMovieContext()
    const favorite=isFavorite(movie.id)
    function onfavclick(e)
    {
        e.preventDefault()
        if(favorite) removeFromFavorites(movie.id)
            else addToFavorites(movie) 
    }
    return(
        <div className="movie-card">
            <div className="movie-poster">
                <img src={`http://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title}></img>   
                <div className='movie-overlay'>      
                    <button className={`favorite-btn ${favorite ? "active":""}`} onClick={onfavclick}>*</button>
                </div>
            </div>
        <div className="movie-info">
                <h1>{movie.title}</h1>
                <img src={movie.poster_path} alt={movie.title} />
            </div>
        </div>
    )
}

export default MovieCard