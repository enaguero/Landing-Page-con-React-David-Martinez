import React from "react";
import Jumbotron from "./Jumbotron.jsx"; 
import Card from "./Card.jsx";           
import Navbar from "./navbar.jsx";       
import Footer from "./footer.jsx";       

const Home = () => {
const cardsData = [
    {
        title: "Pixel Art",
        text: "Aventuras clásicas con mecánicas modernas. Estética retro que te hará vibrar.",
        imageUrl: "https://w.wallhaven.cc/full/e8/wallhaven-e838ko.png",
        buttonText: "Ver Juegos"
    },
    {
        title: "Soundtracks",
        text: "Música envolvente que querrás escuchar siempre. Bandas sonoras de otro mundo.",
        imageUrl: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=500&h=325&fit=crop",
        buttonText: "Escuchar"
    },
    {
        title: "Dev Stories",
        text: "Conoce a las personas detrás de los juegos. Entrevistas y documentales exclusivos.",
        imageUrl: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&h=325&fit=crop",
        buttonText: "Leer más"
    },
    {
        title: "Early Access",
        text: "Sé el primero en jugar y ayudar al desarrollo. Forja el futuro de la industria.",
        imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500&h=325&fit=crop",
        buttonText: "Unirse"
    }
];
    return (
        <>
            <Navbar />
            <div className="container px-4 px-lg-5 mt-5">
                <Jumbotron />
                <div className="row gx-4 gx-lg-5">
                    {/* Usamos map para renderizar las tarjetas dinámicamente */}
                    {cardsData.map((card, index) => (
                        <div className="col-md-6 col-lg-3 mb-5" key={index}>
                            <Card
                                title={card.title}
                                text={card.text}
                                imageUrl={card.imageUrl}
                                buttonText={card.buttonText}
                                buttonUrl={card.buttonUrl}
                            />
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Home;