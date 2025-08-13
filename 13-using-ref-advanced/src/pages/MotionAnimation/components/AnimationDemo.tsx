
import S from '../style.module.css'

function AnimationDemo() {

  const handleMoveAnimation = () => {
    
  }



  return (
    <div className={S.animation}>
      <button 
      className={S.button} 
      type='button'
      onClick={handleMoveAnimation}
      >무빙 애니메이션</button>

      <figure className={S.lollipop}></figure>
    </div>
  )
}
export default AnimationDemo