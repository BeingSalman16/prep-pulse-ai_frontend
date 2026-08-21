import React from "react";
import { Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth";
import Loader from "../../../components/Loader";

const Protected = () => {
    const { loading, user } = useAuth();

    // Authentication check complete hone ka wait
    if (loading) {
        return <Loader />;
    }

    // User logged in nahi hai
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // User authenticated hai
    return <Outlet />;
};

export default Protected;