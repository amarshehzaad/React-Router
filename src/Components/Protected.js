import React from "react";
import { Navigate } from "react-router-dom";

function Protected(props) {
    const { Component } = props;
    
    // Read the value from storage
    const login = localStorage.getItem("login");

    // If the value is NOT the string 'true', redirect to login
    if (login !== 'true') {
        return <Navigate to="/login" replace />;
    }

    // If it IS 'true', show the protected page
    return <Component />;
}

export default Protected;