
import React, { createElement as h } from "../../lib/react.js";



export default function AvatarItem ({face, status='offline',size=64 }) {

    return h('li',
      {className:'avatar'},
      h('figure',null,
        h('div',{className:'cover'},
          h('img',{src:`/avatar/${face}.png`,alt:""})
        ),
        h('figcaption',null,
          h('img',{src:`/icons/status-${status}.svg`,alt:""})
        )
      )
    );
}