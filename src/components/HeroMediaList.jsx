import React, { useEffect, useState } from "react";
import { db } from "../firebase/config";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import "../css/HeroMediaList.css";

const HeroMediaList = () => {
  const [media, setMedia] = useState([]);

  useEffect(() => {
    const fetchMedia = async () => {
      const snapshot = await getDocs(collection(db, "heroMedia"));
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMedia(data);
    };
    fetchMedia();
  }, []);

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "heroMedia", id));
    setMedia(media.filter((m) => m.id !== id));
  };

  return (
    <div className="hero-list">
      {media.map((m) => (
        <div key={m.id} className="hero-card">
          {m.mediaType === "image" ? (
            <img src={m.mediaURL} alt={m.altText || "Hero Media"} />
          ) : (
            <video src={m.mediaURL} controls />
          )}
          <p>{m.altText}</p>
          <button onClick={() => handleDelete(m.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default HeroMediaList;
