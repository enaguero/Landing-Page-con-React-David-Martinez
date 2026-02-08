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
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    imageUrl: PropTypes.oneOfType([PropTypes.string, PropTypes.object]).isRequired, 
    buttonText: PropTypes.string.isRequired,
    buttonUrl: PropTypes.string,  // Opcional, tiene default
};

Card.defaultProps = {
    title: "Próximamente",
    text: "Estamos preparando un nuevo juego indie para ti. ¡Vuelve pronto!",
    imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500",
    buttonText: "Más info",
    buttonUrl: "#",
};

export default Card;