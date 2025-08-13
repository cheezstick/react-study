import type { JSX } from "react";
import JSX_Markup from "./JSX_Markup";





function Learn():JSX.Element{

  return (
    <div className="learn">
      <HeadLine />
      <hr />
      <JSX_Markup/>
    </div>
  )
}

export default Learn;





function HeadLine():JSX.Element{
  // abbr : 줄임말 설명 표기
  const abbr = {
    html : 'Hyper Text Markup Language',
    jsx : {
      abbr : 'JavaScript eXtension form ECMAScript',
      text: 'JSX'
    }
  }

  return (
    <h1 >
      <abbr title={abbr.html}>HTML</abbr> vs
      <abbr title={abbr.jsx.abbr}>{abbr.jsx.text}</abbr> 마크업
    </h1>
  )
}









