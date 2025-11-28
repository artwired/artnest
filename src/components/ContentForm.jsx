import React, { useState, useEffect } from "react";
import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
} from "firebase/firestore";
import "../css/ContentForm.css";

const ContentForm = () => {
  const [content, setContent] = useState({
    bio: "",
    artistStatement: "",
    cta: "",
    logoURL: "",
  });

  useEffect(() => {
    const fetchContent = async () => {
      const snapshot = await getDocs(collection(db, "siteContent"));
      if (!snapshot.empty) {
        setContent(snapshot.docs[0].data());
      }
    };
    fetchContent();
  }, []);

  const handleChange = (e) => {
    setContent({ ...content, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const snapshot = await getDocs(collection(db, "siteContent"));
    if (snapshot.empty) {
      await addDoc(collection(db, "siteContent"), content);
    } else {
      const docRef = doc(db, "siteContent", snapshot.docs[0].id);
      await updateDoc(docRef, content);
    }
  };

  return (
    <form className="content-form" onSubmit={handleSubmit}>
      <label>
        Bio:
        <textarea name="bio" value={content.bio} onChange={handleChange} />
      </label>
      <label>
        Artist Statement:
        <textarea
          name="artistStatement"
          value={content.artistStatement}
          onChange={handleChange}
        />
      </label>
      <label>
        CTA:
        <input
          type="text"
          name="cta"
          value={content.cta}
          onChange={handleChange}
        />
      </label>
      <label>
        Logo URL:
        <input
          type="text"
          name="logoURL"
          value={content.logoURL}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Save Content</button>
    </form>
  );
};

export default ContentForm;
