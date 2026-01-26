import React from "react";

const Jumbotron = () => {
    return (
        <div className="p-5 mb-4 bg-light rounded-3">
            <div className="container-fluid py-5">
                <div className="row align-items-center">
                    <div className="col-md-8 text-start">
                        <h1 className="display-5 fw-bold">Mundos creados por soñadores</h1>
                        <p className="fs-4">
                            Explora nuestra colección curada de joyas independientes. Desde aventuras pixel-art hasta narrativas profundas, encuentra el juego que marcará tu próxima gran historia.
                        </p>
                        <button className="btn btn-primary btn-lg" type="button">Explorar Catálogo</button>
                    </div>
                    <div className="col-md-4 text-center">
                        <img 
                            src="https://w.wallhaven.cc/full/og/wallhaven-ogy2m7.jpg" 
                            className="img-fluid rounded-circle shadow-lg border border-3 border-white" 
                            alt="Indie World"
                            style={{ width: "250px", height: "250px", objectFit: "cover" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Jumbotron;