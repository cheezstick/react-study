import type React from "react"
import UserPage from "./pages/users/components/UserPage"




function Playground() {
  return (
    <div style={styles}>
      <UserPage/>
    </div>
  )
}

export default Playground



const styles:React.CSSProperties = {
  display:'flex',
  flexDirection:'column',
  gap:20
}



















