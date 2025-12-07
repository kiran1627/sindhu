import React from "react";
import { useNavigate } from "react-router-dom";

const NextButton = ({ to, label = "Next" }) => {
    const navigate = useNavigate();

    return (
        <button className="next-button" onClick={() => navigate(to)}>
            {label} ➜
        </button>
    );
};

export default NextButton;
