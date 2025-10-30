import React from "react";
import "./header.css";

const header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Peça sua comida favorita aqui</h2>
        <p>
          Escolha em um menu diversificado que apresenta uma deliciosa variedade
          de pratos elaborados com os melhores ingredientes e expertise
          culinária. Nossa missão é satisfazer seus desejos e elevar sua
          experiência gastronômica, uma refeição deliciosa de cada vez.
        </p>
        <button>Veja o Menu</button>
      </div>
    </div>
  );
};

export default header;
