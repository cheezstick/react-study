import { useState } from "react";



function Counter() {

  const [number, setNumber] = useState(0)

  const handleClick = () => {

    // 이렇게 콜백으로 떨어지는 경우 n은 이전의 값을 받기 때문에 여기서는 n이 3씩 증가하게 됨.
    setNumber(n => n+1);
    setNumber(prev => prev+1);
    setNumber(n => n+1);
    setNumber(40);

  }

  return (
    <>
      <h1> { number } </h1>
      <button type="button" onClick={handleClick}> + </button>
    </>
  )
}

export default Counter