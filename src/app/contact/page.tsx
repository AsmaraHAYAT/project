import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
      <img
        src="img.jpg"
        alt="Contact"
        className="w-80 h-48 object-cover rounded-xl shadow-md mx-auto"
      />
      <p className="mt-4 text-lg">You can reach us at: contact@example.com</p>
    </section>
  );
};

export default Contact;
