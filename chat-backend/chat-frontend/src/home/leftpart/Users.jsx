import React from 'react'
import User from "./User"
import useGetAllUsers from '../../context/useGetAllUsers'
import { all } from 'axios';
import { useAuth } from "../../context/Authprovider";

function Users() {
  const [allUsers, loading] = useGetAllUsers();
  const [authUser] = useAuth();

  const filteredUsers = allUsers.filter(
    (user) => user._id !== authUser?.user?._id
  );

  return (
    <div>
      <h1 className='px-8 py-2 text-white font-semibold bg-slate-800 rounded-md'>
        Messages
      </h1>

<div
  className="py-2 flex-1 overflow-y-auto hide-scrollbar"
  style={{ maxHeight: "calc(84vh - 10vh)" }}
>
        {filteredUsers.map((user) => (
          <User key={user._id} user={user} />
        ))}
      </div>
    </div>
  )
}
export default Users