import MovieCard from "../components/MovieCard"
import '../css/Home.css'
import {useState} from "react"
function Home()
{
    const [searchquery,setsearchquery]= useState("");
    const movies=[
        {id:1,title:"saahoo",release_date:"2020"},
        {id:2,title:"billa",release_date:"2021"},
        {id:3,title:"saalar",release_date:"2022"},
    ]

    const handlesubmit = () =>{
        alert(searchquery)
    }
    return (
        <div className="Home">
            <form onSubmit={handlesubmit} className="search">
                
                <input type="text" 
                placeholder="search for movies..." 
                className="search-input"
                value={searchquery}
                onChange={(e)=>setsearchquery(e.target.value)}
                />
                
                
                <button type="submit" >search</button>
            </form>
            
            <div className="movie-grid">
                {movies.map(
                    (i) => (
                    <MovieCard movie={i} key={i.id} />
                ))}
            
            </div>
        </div>
    )
}
export default Home