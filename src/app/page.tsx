import React from "react";

const Home: React.FC = () => {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to Home Page</h1>
      <img
        src="img.jpg"
        alt="Nature"
        className="w-80 h-48 object-cover rounded-xl shadow-md mx-auto"
      />
    </section>
  );
};

export default Home;
