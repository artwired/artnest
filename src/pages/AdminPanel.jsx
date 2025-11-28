import React, { useState } from "react";
import Dashboard from "../components/Dashboard";
import TwoDArtworkForm from "../components/TwoDArtworkForm";
import ThreeDArtworkForm from "../components/ThreeDArtworkForm";
import DigitalProductForm from "../components/DigitalProductForm";
import InstallationForm from "../components/InstallationForm";
import ArtworkList from "../components/ArtworkList";
import HeroMediaForm from "../components/HeroMediaForm";
import HeroMediaList from "../components/HeroMediaList";
import ContentForm from "../components/ContentForm";
import "../css/AdminPanel.css";

const AdminPanel = () => {
  const [selectedType, setSelectedType] = useState("2D");

  return (
    <div className="admin-panel">
      <h1>ArtNest Admin Panel</h1>
      <Dashboard />

      <section>
        <h2>Artworks</h2>
        <div className="type-tabs">
          {["2D", "3D", "Digital", "Installation"].map((type) => (
            <button
              key={type}
              className={selectedType === type ? "active" : ""}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>

        {selectedType === "2D" && <TwoDArtworkForm />}
        {selectedType === "3D" && <ThreeDArtworkForm />}
        {selectedType === "Digital" && <DigitalProductForm />}
        {selectedType === "Installation" && <InstallationForm />}

        <ArtworkList type={selectedType} />
      </section>

      <section>
        <h2>Homepage Hero Media</h2>
        <HeroMediaForm />
        <HeroMediaList />
      </section>

      <section>
        <h2>Site Content</h2>
        <ContentForm />
      </section>
    </div>
  );
};

export default AdminPanel;
