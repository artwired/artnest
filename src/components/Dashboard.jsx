import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/config";
import "../css/Dashboard.css";

const Dashboard = () => {
  const [artworksCount, setArtworksCount] = useState(0);
  const [heroCount, setHeroCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      const artworksSnap = await getDocs(collection(db, "artworks"));
      const heroSnap = await getDocs(collection(db, "heroMedia"));
      setArtworksCount(artworksSnap.size);
      setHeroCount(heroSnap.size);
    };
    fetchData();
  }, []);

  return (
    <div className="dashboard">
      <div className="card">Artworks: {artworksCount}</div>
      <div className="card">Hero Media: {heroCount}</div>
    </div>
  );
};

export default Dashboard;
