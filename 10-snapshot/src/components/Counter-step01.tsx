import { useState } from "react";



function Counter() {

  const [number, setNumber] = useState(0)

  const handleClick = () => {

    // 이전의 스냅샷을 기준으로 값이 변하기 때문에 setNumber을 3번 해도 5만 커짐.
    // setNumber(number + 5);
    // setNumber(number + 5);
    setNumber(number + 5);

    alert(number); // 0 출력

  }

  return (
    <>
      <h1> { number } </h1>
      <button type="button" onClick={handleClick}> + </button>
    </>
  )
}

export default Counter