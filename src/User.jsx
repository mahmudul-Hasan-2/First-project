import React from 'react';

const User = ({ user }) => {

    const getBadgeClass = (status) => {
        if (status === 'Active') return 'badge-success';
        if (status === 'Inactive') return 'badge-error';
        if (status === 'Pending') return 'badge-warning';
        return 'badge-ghost'; // Default class
    };

    return (
        <div className=''>
            <div className='p-5 m-5 bg-amber-700 space-y-5 rounded-lg'>
                <div className='flex items-center justify-between'>
                    <h2>{user.name}</h2>
                    <div className={`badge ${getBadgeClass(user.status)}`}>
                        {user.status}
                    </div>
                </div>
                <p className='badge badge-primary'>{user.role}</p>
                <p>{user.email}</p>
            </div>
        </div >
    );
};

export default User;