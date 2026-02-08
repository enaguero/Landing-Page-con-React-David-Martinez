import React from "react";
import Jumbotron from "./Jumbotron.jsx"; 
import Card from "./Card.jsx";           
import Navbar from "./Navbar.jsx";       
import Footer from "./Footer.jsx";
import { cardsData } from "../data/cardsData.js";

const Home = () => {
    return (
        <>
            <Navbar />
            <div className="container px-4 px-lg-5 mt-5">
                <Jumbotron />
                <div className="row gx-4 gx-lg-5">
                    {cardsData.map((card) => (
                        <div className="col-md-6 col-lg-3 mb-5" key={card.id}>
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