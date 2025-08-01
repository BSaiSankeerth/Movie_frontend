import '../css/Fav.css'
import { useMovieContext} from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
function fav()
{
    const {favorites}=useMovieContext()
    if(favorites)
    {
        return(
        <div className="favorites">
            <h2>your favorites</h2>
            <div className="movie-grid">
                    {favorites.map(
                        (i) => (
                        <MovieCard movie={i} key={i.id} />
                    ))}
                </div>
        </div>

    )}
    return(
        <div className="fav-empty" >
        <h1>no fav movies yet</h1>
        </div>
    )
}
export default fav 