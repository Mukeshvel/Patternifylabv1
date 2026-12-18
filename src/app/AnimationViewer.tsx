"use client";

import { useEffect, useRef, useState } from "react";

import lessonCards from "./lesson-cards.json";
import { StepControls } from "./StepControls";

type LessonStep = {
  title: string;
  body: string[];
  lines: number[];
  noteTitle?: string;
  noteText?: string;
};

const cards: Record<string, { steps: LessonStep[]; code: string[] }> = lessonCards;
const animationsUrl = "https://patternifyanimations.vercel.app/";
// Coordinates of the diagram in the embedded player's desktop layout.
const stage = { left: 306, top: 164, width: 510, height: 540 };

export default function AnimationViewer({ lesson, title, initialStep }: { lesson: string; title: string; initialStep?: number }) {
  const sourceLesson = lesson === "fast-slow-pointers" ? "fast-slow" : lesson;
  const content = cards[sourceLesson];
  const requestedStep = initialStep ?? 1;
  const [step, setStep] = useState(
    Number.isInteger(requestedStep) && requestedStep >= 1 && requestedStep <= content.steps.length
      ? requestedStep : 1,
  );
  const current = content.steps[step - 1];
  const animationUrl = `${animationsUrl}#/${sourceLesson}/${step}`;
  const viewport = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const resize = () => setScale(element.clientWidth / stage.width);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="animationViewer" aria-label={title + " animation"}>
      <div className="lessonStageLayout">
        <div className="lessonText">
          <section className="lessonDetail" aria-labelledby="step-heading">
            <h2 id="step-heading">Step explanation</h2>
            <div className="lessonNarration" aria-live="polite">
              <span>Step {step} of {content.steps.length}</span>
              <h3>{current.title}</h3>
              {current.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {current.noteText && <p className="lessonNote"><strong>{current.noteTitle}</strong> {current.noteText}</p>}
            </div>
          </section>
          <section className="lessonDetail" aria-labelledby="code-heading">
            <h2 id="code-heading">Pseudocode</h2>
            <pre tabIndex={0}><code>{content.code.map((line, index) => (
              <span className={current.lines.includes(index + 1) ? "activeCodeLine" : undefined} key={index}>
                {line || "\u00A0"}
              </span>
            ))}</code></pre>
          </section>
        </div>
        <div className="lessonAnimation">
          <div className="animationViewport" ref={viewport}>
            <iframe
              title={title + " animation, step " + step}
              src={animationUrl}
              sandbox="allow-scripts allow-same-origin"
              referrerPolicy="no-referrer"
              aria-hidden="true"
              tabIndex={-1}
              scrolling="no"
              style={{ transform: `scale(${scale}) translate(-${stage.left}px, -${stage.top}px)` }}
            />
          </div>
          <StepControls className="animationSteps" label="Animation steps"
            titles={content.steps.map((item) => item.title)} current={step - 1}
            onSelect={(index) => setStep(index + 1)} />
          <a className="animationSourceLink" href={animationUrl} target="_blank" rel="noreferrer">
            Open in Patternify Animations <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
