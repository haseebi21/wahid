// src/app/page.tsx

"use client";
import React from "react";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mt-10">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          Welcome to ShieldPro Company
        </h1>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
          We provide high-quality protectors to keep your devices safe and
          durable. From mobile screen protectors to laptop and gadget covers, we
          ensure complete protection with premium quality.
        </p>
      </section>

      {/* Info Section */}
      <section className="mt-12 grid md:grid-cols-3 gap-8 w-full max-w-6xl">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Screen Protectors
          </h2>
          <p className="text-gray-700">
            Ultra-clear, anti-scratch, and durable screen protectors for all
            smartphones.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Laptop Safety
          </h2>
          <p className="text-gray-700">
            Protective films and covers designed to safeguard your laptops from
            scratches and dust.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Tablet Protectors
          </h2>
          <p className="text-gray-700">
            Premium protection solutions for tablets with smooth touch
            sensitivity.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Camera Lens Guard
          </h2>
          <p className="text-gray-700">
            Special lens protectors to keep your mobile camera safe without
            losing clarity.
          </p>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Anti-Shock Covers
          </h2>
          <p className="text-gray-700">
            Strong and shockproof covers for devices to prevent accidental
            damage.
          </p>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Long-Lasting Protection
          </h2>
          <p className="text-gray-700">
            Our protectors are built to last and ensure safety for years.
          </p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
