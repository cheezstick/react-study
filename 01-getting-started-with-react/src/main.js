    // <ul class="planet" lang="en">
    //   <li class="item">
    //     <img src="/planet/image-01.jpg" alt="" />
    //     <span class="content">Life on Earth</span>
    //     <button type="button" title="아이템 이동 (위/아래 화살표 키 활용)">
    //       <img
    //         src="/icons/icon.svg"
    //         alt="아이템 이동 (위/아래 화살표 키 활용)"
    //       />
    //     </button>
    //   </li>
    // </ul>

import {createElement} from './lib/react.js'
import {createRoot} from './lib/react-dom.js'




const listData = {
  items: [],
};




/* Proxy */
// 우회 대체
// 리액트가 어떻게 반응형으로 진행되는지 JS로 모방해보려고 사용한 것.
// 리액트는 Proxy 안씀
/*
target    : 원래 감싼 대상 객체 (listData)  => { items:[...]}
prop      : 접근하려는 속성 키              => 'items'
newValue  : 새로 설정하려는 값              => {...reactiveListData.items{...}}
*/


const reactiveListData = new Proxy(listData,{

  get(target,prop){
    return target[prop];
  },

  set(target,prop,newValue){
    const oldValue = target[prop];

    target[prop] = newValue;
    render();

    return true;
  }
});











const root = createRoot(document.getElementById('app'));


function render() {
  const children = listData.items.map(({id,title})=>{
    const liElement = createElement('li',{key:id, className:"item"},
    createElement('img',{src:`/planet/image-0${id}.jpg`}),
    createElement('span',{className:"content"},`${title}`),
    createElement('button',{type:"button",title:"아이템 이동 (위/아래 화살표 키 활용)"},
      createElement('img',{src:"/icons/icon.svg", alt:"아이템 이동 (위/아래 화살표 키 활용)"}))
    );
    return liElement;
  })
  const ulElement = createElement('ul',{className:"planet",lang:"en"},children);
  root.render(ulElement);
}


render();







setTimeout(()=>{
  reactiveListData.items = [
    ...reactiveListData.items,
    {
      id:1,
      title:'Life on Earth'
    }
  ]
  console.log(listData);
},1000);

setTimeout(()=>{
  reactiveListData.items = [
    ...reactiveListData.items,
    {
      id:2,
      title:'Life on Earth'
    }
  ]
  console.log(listData);
},2000);

setTimeout(()=>{
  reactiveListData.items = [
    ...reactiveListData.items,
    {
      id:3,
      title:'Life on Earth'
    }
  ]
  console.log(listData);
},3000);

setTimeout(()=>{
  reactiveListData.items = [
    ...reactiveListData.items,
    {
      id:4,
      title:'Life on Earth'
    }
  ]
  console.log(listData);
},4000);




