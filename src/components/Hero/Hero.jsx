import React from "react";
import styles from "./Hero.module.css";
import { getImageUrl } from "../../utils";
import { FiDownload } from "react-icons/fi"; // using react-icons

export const Hero = () => {
  return (
    <section className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Hi, I'm Prajin Kumar P</h1>
        <ul className={styles.description}>
          <li>I’m a Software Developer skilled in Java, Spring Boot, DSA, REST APIs, SQL, and backend engineering with 4 years of practical experience.</li>
          <li>Through my work at NeuralRays AI and Atos, I’ve built scalable backend systems, developed API integrations, improved performance, and contributed to real-world projects.</li>
          <li>I’ve solved 1500+ DSA problems across LeetCode, GFG, Atcoder, and Codeforces, strengthening my problem-solving, clean coding, and debugging abilities.</li>
          <li>Winner of multiple competitive programming contests and top hackathons.</li>
          <li>I’m looking for opportunities where I can contribute to impactful engineering teams and grow as an SDE Developer.</li>

        </ul>
        
        <a href="/prajin.pdf" target="_blank" className={styles.contactBtn}>
          Resume <FiDownload style={{ marginLeft: "8px" }} />
        </a>
        
      </div>
      <img
        src={getImageUrl("hero/prajin.png")}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />
    </section>
  );
};
