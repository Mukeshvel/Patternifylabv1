import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { stages, questionsFor } from "@/lib/roadmap";
import { Questions } from "../Questions";
import styles from "./practice.module.css";
import "../studio.css";

export const metadata: Metadata = { title: "Practice" };

export default async function Practice({ searchParams }: { searchParams: Promise<{ stage?: string }> }) {
  const query = await searchParams;
  const stage = stages.find((entry) => entry.id === query.stage);
  const items = (stage ? [stage] : stages)
    .flatMap((entry) => entry.topics.flatMap((topic) => questionsFor(topic.id)))
    .sort((a, b) => a.title.localeCompare(b.title));

  return (
    <div className={styles.surface}>
      <div className={styles.content}>
        <header className={styles.hero}>
          <div>
            <p className={styles.eyebrow} aria-hidden="true">Practice</p>
            <h1>Practice</h1>
            <p>Pick a question and try to recognize the pattern before opening the hint.</p>
          </div>
          <Image className={styles.heroArt} src="/dashboards/practice.webp" alt=""
            width={420} height={420} sizes="(max-width: 620px) 120px, 280px" preload />
        </header>
        <nav className={styles.filters} aria-label="Practice stages">
          <Link aria-current={!stage ? "page" : undefined} href="/practice">Mixed practice</Link>
          {stages.map((entry) => (
            <Link key={entry.id} aria-current={entry === stage ? "page" : undefined} href={`/practice?stage=${entry.id}`}>
              {entry.title}
            </Link>
          ))}
        </nav>
        <section className={styles.questions} aria-labelledby="practice-stage">
          <div className={styles.questionBar}>
            <h2 id="practice-stage">{stage?.title ?? "All stages"}</h2>
            <span>{items.length} questions</span>
          </div>
          <Questions items={items} />
        </section>
      </div>
    </div>
  );
}
