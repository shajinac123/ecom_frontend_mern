import { Navigate } from "react-router-dom"
function Dasboard() {

    const isLogin=localStorage.getItem("login")
  return (
    <div>
     {isLogin?
    <>
     

      <h1>Shaaz dashboard</h1>


    </>:<>
    <Navigate to={'/'}/>
    </> 
    }
    </div>
  )
}

export default Dasboard
