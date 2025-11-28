import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import "../css/ArtworkList.css";

const ArtworkList = ({ type }) => {
  const [artworks, setArtworks] = useState([]);

  useEffect(() => {
    const fetchArtworks = async () => {
      const q = query(
        collection(db, "artworks"),
        where("artworkType", "==", type)
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setArtworks(data);
    };
    fetchArtworks();
  }, [type]);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "artworks", id));
    setArtworks(artworks.filter((a) => a.id !== id));
  };

  return (
    <div className="artwork-list">
      {artworks.map((art) => (
        <div key={art.id} className="artwork-card">
          <img src={art.mediaURL} alt={art.altText || art.title} />
          <h3>{art.title}</h3>
          {art.dimensions && (
            <p>
              Dimensions: {art.dimensions.width} x {art.dimensions.height}
              {art.dimensions.depth ? ` x ${art.dimensions.depth}` : ""}
            </p>
          )}
          <p>Price: {art.price ? `$${art.price}` : "N/A"}</p>
          <button onClick={() => handleDelete(art.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ArtworkList;
