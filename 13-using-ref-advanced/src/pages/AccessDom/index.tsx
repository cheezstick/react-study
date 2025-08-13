
import React, { useState } from 'react'
import S from './style.module.css'
import CardList from './components/CardList';
import Zombie from '@/pages/AccessDom/assets/zombie.png'
import Syoyo from '@/pages/AccessDom/assets/syoyo.png'

const MOVIE_LIST = [
  {
    id:1,
    href:'https://cgv.co.kr/cnm/cgvChart/movieChart/89676',
    label:'좀비딸',
    images:{
      src:'https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000089/89676/89676_320.jpg',
      character:Zombie
    }
  },
  {
    id:2,
    href:'https://cgv.co.kr/cnm/cgvChart/movieChart/89892',
    label:'하이큐',
    images:{
      src:'https://cdn.cgv.co.kr/cgvpomsfilm/Movie/Thumbnail/Poster/000089/89892/89892_320.jpg',
      character:Syoyo
    }
  }
]



function AccessDom() {

  const [movieList] = useState(MOVIE_LIST);
  const [usingPopup,setUsingPopup] = useState(false);
  

  const handleToggle = (e:React.ChangeEvent<HTMLInputElement>) => {
    setUsingPopup(e.target.checked);
  }

  return (
    <main className={S.container}>
      <h1>Access - dom</h1>
      <div style={{marginBottom:'5rem'}}>
        <p>리액트 DOM이 아닌, 실제 DOM 노드에 접근하여 조작하는 방법을 학습합니다.</p>
        <p>
          <a href="https://micku7zu.github.io/vanilla-tilt.js/">vanilla-tilt.js</a>
          를 사용해 컴포넌트 DOM 노드에 3D 틸트 이펙트를 설정해보세요.
        </p>
        <label>
          <input type="checkbox" checked={usingPopup} onChange={handleToggle}/>
          팝업 효과 켜기/끄기
        </label>
      </div>
      <CardList list={movieList} usingPopup={usingPopup}/>
    </main>
  )
}
export default AccessDom