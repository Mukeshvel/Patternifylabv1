import type { Metadata } from "next";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About and Contribute",
  description: "Learn how Patternify Lab is structured and how to propose learning content."
};

const contributionSteps = [
  "Choose a topic under content/roadmap and copy a neighboring question.",
  "Write a short explanation and a visual example in your own words.",
  "Include the LeetCode link and an optional solution.",
  "Run the content checks and submit a pull request for review.",
];

export default function AboutPage() {
  return (
    <div className={styles.surface}>
      <div className={styles.content}>
        <header className={styles.hero}>
          <p className={styles.eyebrow}>Open learning, built together</p>
          <h1>About Patternify Lab</h1>
          <p>
            Patternify Lab is a free, open-source learning platform for algorithmic thinking. It connects
            clear concepts, visual explanations, pattern recognition, and independent practice.
          </p>
          <span className={styles.heroArt} aria-hidden="true" />
        </header>
        <div className={styles.layout}>
          <section className={styles.card}>
            <h2>Contribute learning content</h2>
            <p>
              Each roadmap question lives in its own file. Add a question through a pull request and a
              maintainer can review it before publication.
            </p>
            <ol className={styles.steps} role="list">
              {contributionSteps.map((step, index) => (
                <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
              ))}
            </ol>
            <Link className={styles.practiceLink} href="/practice">
              Browse practice questions <span aria-hidden="true">→</span>
            </Link>
          </section>
          <aside className={styles.aside}>
            <section className={`${styles.card} ${styles.notice}`}>
              <span className={styles.stackArt} aria-hidden="true" />
              <div>
                <h2>One content change at a time</h2>
                <p>
                  Problem folders are isolated. Contributors do not write arbitrary CSS or change global
                  application styles when adding ordinary learning material.
                </p>
              </div>
            </section>
            <section className={`${styles.card} ${styles.principles}`}>
              <span className={styles.targetArt} aria-hidden="true" />
              <div>
                <h2>Learning principles</h2>
                <ul role="list">
                  <li>Teach the reasoning before showing a solution.</li>
                  <li>Use a visual only when it clarifies algorithmic behavior.</li>
                  <li>Keep the source platform as the destination for submissions.</li>
                  <li>Prefer small, reviewed additions over unverified collections.</li>
                </ul>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
