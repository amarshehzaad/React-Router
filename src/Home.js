import { Link, Navigate, useNavigate } from "react-router-dom";

function Home (){
    const Navigate= useNavigate();
    const Navtopage=(url)=>{
        Navigate(url)
    }
    return(
        <div>
            <h1>Home page</h1>
            <p>hi this is my home page we are learning React JS</p>
            <Link to= "/about" > go to about </Link>
            <br></br>
             <br></br>
            <button onClick={()=>Navtopage("/about")}>Go to about page</button>
            <br></br>
            <button onClick={()=>Navtopage("/contact")}>go to Contact page</button>
        </div>
    )
}
export default Home;