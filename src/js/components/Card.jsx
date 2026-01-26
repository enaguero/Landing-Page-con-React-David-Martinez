import React from "react";
import PropTypes from "prop-types";

const Card = ({ title, text, imageUrl, buttonText, buttonUrl }) => {
    return (
        <div className="card h-100">
            <img src={imageUrl} className="card-img-top" alt={title} />
            <div className="card-body text-center">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{text}</p>
            </div>
            <div className="card-footer">
                <a href={buttonUrl} className="btn btn-primary">{buttonText}</a>
            </div>
        </div>
    );
};

Card.propTypes = {
    title: PropTypes.string,
    text: PropTypes.string,
    imageUrl: PropTypes.string,
    buttonText: PropTypes.string,
    buttonUrl: PropTypes.string,
};

Card.defaultProps = {
    title: "Card title",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Expedita, rerum!",
    imageUrl: "https://via.placeholder.com/500x325", // Imagen por defecto
    buttonText: "Find Out More!",
    buttonUrl: "#",
};

export default Card;