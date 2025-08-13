import { createElement as h } from "../lib/react.js";
import Avatar from "../components/avatar/Avatar.js";


export default function AvatarPage(){

  return h(
    'ul',
    {className:'avatarList'},
    h(Avatar,{name:'jjanggu',status:'online'}),
    h(Avatar,{name:'boss',status:'dont-disturb'}),
    h(Avatar,{name:'mom',status:'offline'}),
    h(Avatar,{name:'yuri',status:'away'}),
  )
}