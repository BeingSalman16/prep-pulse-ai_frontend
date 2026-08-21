import React from "react";
import "./Loader.scss";

const Loader = ({
    title = "Loading...",
    message = "Please wait while we process your request.",
}) => {
    return (
        <div className="app-loader">
            <div className="app-loader__card">

                {/* Loader Icon */}
                <div className="app-loader__icon-wrapper">
                    <div className="app-loader__ring"></div>

                    <div className="app-loader__logo">
                        <span></span>
                    </div>
                </div>

                {/* Text */}
                <div className="app-loader__content">
                    <h2>{title}</h2>

                    <p>{message}</p>

                    <div className="app-loader__dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Loader;