import React, { useState } from "react";
import { db, storage } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "../css/HeroMediaForm.css";

const HeroMediaForm = () => {
  const [file, setFile] = useState(null);
  const [altText, setAltText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const storageRef = ref(storage, `heroMedia/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    await addDoc(collection(db, "heroMedia"), {
      mediaURL: url,
      mediaType: file.type.startsWith("video") ? "video" : "image",
      altText,
      createdAt: new Date(),
    });

    setFile(null);
    setAltText("");
  };

  return (
    <form className="hero-form" onSubmit={handleSubmit}>
      <label>
        File:
        <input
          type="file"
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files[0])}
          required
        />
      </label>

      <label>
        Alt Text:
        <input
          type="text"
          value={altText}
          onChange={(e) => setAltText(e.target.value)}
        />
      </label>

      <button type="submit">Add Hero Media</button>
    </form>
  );
};

export default HeroMediaForm;
