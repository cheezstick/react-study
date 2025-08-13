import {Avatar} from '../components/Avatar';

function AvatarListPage() {
  
  return (
    <ul className="avatarList">
      <Avatar name="jjanggu" status="online" />
      <Avatar name="jjanga" status="online" />
      <Avatar name="boss" status="online" />
      <Avatar name="stone" status="online" />
      <Avatar name="hoon" status="online" />
      <Avatar name="yuri" status="online" />
      <Avatar name="mom" status="online" />
    </ul>
  );
}

export default AvatarListPage;