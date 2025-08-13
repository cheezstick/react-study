import React, { createElement as h } from "../lib/react.js";
import { listData } from "../data/avatarData.js";
import AvatarItem from "../components/avatar/AvatarItem.js";
import AvatarList from "../components/avatar/AvatarList.js";



export default function AvatarPage () {
  return h(
      AvatarList,
      null,
      listData.items.map(({face,status})=> h(AvatarItem,{ key:face, face, status }))
    );
}

