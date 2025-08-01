import MovieCard from "../components/MovieCard"
import '../css/Home.css'
import {useState,useEffect} from "react"
import {getPopularMovies,searchMovies} from "../server/api";
function Home()
{
    const [searchquery,setsearchquery]= useState("");
    const [movie,setMovies]=useState([]);
    const [load,setload]=useState(true)
    useEffect(()=>{
        const PopularMovies=async()=>{
            try{
                const popmovies=await getPopularMovies()
                setMovies(popmovies)
            }catch (err){
                console.log(err);
                console.log("failed")
            }
            finally{
                setload(false)
            }
        }
        PopularMovies()

    },[])

    const handlesubmit = async(e) =>{
        e.preventDefault();
        if (!searchquery.trim())return 
        setload(true)
        try{
            const searchres=await searchMovies(searchquery)
            setMovies(searchres)
        }catch(err){
            console.log(err)
        } finally{
            setload(false)
        }
    }
    return (
        <div className="Home">
            <form onSubmit={handlesubmit} className="search-form">
                
                <input type="text" 
                placeholder="search for movies..." 
                className="search-input"
                value={searchquery}
                onChange={(e)=>setsearchquery(e.target.value)}
                />
                
                
                <button type="submit" >search</button>
            </form>
            
            <div className="movie-grid">
                {movie.map(
                    (i) => (
                    <MovieCard movie={i} key={i.id} />
                ))}
            
            </div>
        </div>
    )
}
export default Home