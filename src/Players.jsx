import React from 'react';

const Players = ({ name, age, isStudent }) => {
    return (
        <div>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>{isStudent === true ? "I'm a Student" : "I'm recently graduated from Harvard University"}</p>
        </div>
    );
};

export default Players;