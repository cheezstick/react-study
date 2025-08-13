

import userData from '@/data/users.json'
import { useState } from 'react'
import UserSearchBox from './UserSearchBox';
import UserList from './UserList';
import UserListCount from './UserListCount';
import InstantSearch from './InstantSearch';



function UserPage() {

  const [users] = useState(userData);

  const handleSearch
  

  return (
    <div className="UserPage">
      <InstantSearch/>
      <UserSearchBox 
      onSearch={handleSearch} 
      onReset={handleSearch} 
      onSearch={}
      />
      <UserList users={searchedUserList} />
      <UserListCount></UserListCount>
    </div>
  )
}
export default UserPage