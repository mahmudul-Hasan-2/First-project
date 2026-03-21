import React from 'react';
import User from './User';

const Users = ({ users }) => {
    console.log(users);
    return (
        <div className='grid grid-cols-1 md:grid-cols-2 w-full lg:grid-cols-3 max-w-7xl mx-auto'>
            {
                users.map(user => <User key={user.id} user={user}></User>)
            }
        </div>
    );
};

export default Users;