import React from 'react';
import UserTableWithTagFilter from './UserTableWithTagFilter';

function App(props) {
    return (
        <div>
            {props.config.PROUSERROLE == "admin" && <UserTableWithTagFilter />}
            {props.config.PROUSERROLE != "admin" && "доступ заборонено"}
        </div>
    );
}

export default App;
