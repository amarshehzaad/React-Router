import { Link } from "react-router-dom";

function Page404 (){
    return(
        <div>
            <h1> page404 </h1>
            <Link to="/home">go to homepage</Link>
        </div>
    )
}
export default Page404;