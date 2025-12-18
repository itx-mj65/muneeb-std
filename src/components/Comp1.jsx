import { useContext } from "react"
import { Countercontext } from "../context/context"


const Comp1 = () => {

   const data = useContext(Countercontext)


  return (
    <div>Comp1  
        <h1> from comp 1 {data}</h1> </div>
  )
}

export default Comp1