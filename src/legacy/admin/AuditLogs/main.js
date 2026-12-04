import React from 'react';
import AuditLogsList from './AuditLogsList';

function App(props) {
    return (
        <div>
            {props.config.PROUSERROLE == "admin" && <AuditLogsList config={props.config} />}
            {props.config.PROUSERROLE != "admin" && "доступ заборонено"}
        </div>
    );
}

export default App;
