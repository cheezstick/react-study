import { useUserContext } from "@/hook/useUserContext";
import { useImperativeHandle } from "react";
import { useTheme } from "./ThemeContext";


function GrandChild() {

  const {username, setUsername} = useUserContext();
  const {theme:{colors,spacing},toggleTheme} = useTheme();

  return (
    <div style={{
      background:colors.background,
      color:colors.primary,
      border :'1px solid gray',
      padding :spacing.md
    }}>
      <h4>바뀐다33333333</h4>
      <button
      type="button"
      onClick={toggleTheme}
      style={{padding:spacing.md, margin:spacing.md}}
      >CHANGE THEME</button>
      <p
      style={{
        marginBottom:spacing.lg
      }}
      >
        안녕하세요 {username} 님</p>
      <button 
      type="button" 
      onClick={()=>{
        setUsername('치즈')
        }
      }>나도 사용자 변경!</button>
    </div>
  )
}
export default GrandChild