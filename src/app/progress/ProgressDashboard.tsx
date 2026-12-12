import Link from "next/link";
import stages from "../curriculum.json";
import { StageProgress } from "../StageProgress";
import styles from "./progress.module.css";

export function ProgressDashboard() {
  return (
    <div className={styles.surface}>
      <div className={styles.content}>
        <header className={styles.hero}>
          <h1>Your progress</h1>
          <p>Completed topics and your last visit in each stage are saved in this browser.</p>
          <span className={styles.heroArt} aria-hidden="true" />
        </header>
        <div className={styles.cards}>
          {stages.map((stage) => (
            <section className={styles.card} key={stage.id}>
              <h2>
                <Link href={`/?stage=${stage.id}`} className={styles.stageLink}>
                  <span className={styles.icon} data-stage={stage.id} aria-hidden="true" />
                  {stage.title} <span aria-hidden="true">→</span>
                </Link>
              </h2>
              <StageProgress stageId={stage.id} />
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
