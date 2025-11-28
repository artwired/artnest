import React, { useState } from "react";
import { db, storage } from "../firebase/config";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import "../css/TwoDArtworkForm.css";

const TwoDArtworkForm = () => {
  const [title, setTitle] = useState("");
  const [medium, setMedium] = useState("");
  const [customMedium, setCustomMedium] = useState("");
  const [surface, setSurface] = useState("");
  const [customSurface, setCustomSurface] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [dateCreated, setDateCreated] = useState("");
  const [price, setPrice] = useState("");
  const [file, setFile] = useState(null);
  const [altText, setAltText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    const storageRef = ref(storage, `artworks/${file.name}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);

    await addDoc(collection(db, "artworks"), {
      artworkType: "2D",
      title,
      medium: medium === "Other" ? customMedium : medium,
      surface: surface === "Other" ? customSurface : surface,
      dimensions: { width, height },
      dateCreated: dateCreated || null,
      price: price || null,
      mediaURL: url,
      mediaType: file.type.startsWith("video") ? "video" : "image",
      altText,
      createdAt: new Date(),
    });

    // Reset form
    setTitle("");
    setMedium("");
    setCustomMedium("");
    setSurface("");
    setCustomSurface("");
    setWidth("");
    setHeight("");
    setDateCreated("");
    setPrice("");
    setFile(null);
    setAltText("");
  };

  return (
    <form className="artwork-form" onSubmit={handleSubmit}>
      <label>
        Title:
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </label>

      <label>
        Medium:
        <select
          value={medium}
          onChange={(e) => setMedium(e.target.value)}
          required
        >
          <option value="">Select</option>
          <option value="Acrylic">Acrylic</option>
          <option value="Oil">Oil</option>
          <option value="Watercolor">Watercolor</option>
          <option value="Other">Other</option>
        </select>
        {medium === "Other" && (
          <input
            type="text"
            placeholder="Custom Medium"
            value={customMedium}
            onChange={(e) => setCustomMedium(e.target.value)}
          />
        )}
      </label>

      <label>
        Surface:
        <select
          value={surface}
          onChange={(e) => setSurface(e.target.value)}
          required
        >
          <option value="">Select</option>
          <option value="Canvas">Canvas</option>
          <option value="Paper">Paper</option>
          <option value="Metal">Metal</option>
          <option value="Other">Other</option>
        </select>
        {surface === "Other" && (
          <input
            type="text"
            placeholder="Custom Surface"
            value={customSurface}
            onChange={(e) => setCustomSurface(e.target.value)}
          />
        )}
      </label>

      <label>
        Width:
        <input
          type="number"
          value={width}
          onChange={(e) => setWidth(e.target.value)}
          required
        />
      </label>

      <label>
        Height:
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
          required
        />
      </label>

      <label>
        Date Created:
        <input
          type="date"
          value={dateCreated}
          onChange={(e) => setDateCreated(e.target.value)}
        />
      </label>

      <label>
        Price:
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </label>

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

      <button type="submit">Add Artwork</button>
    </form>
  );
};

export default TwoDArtworkForm;
