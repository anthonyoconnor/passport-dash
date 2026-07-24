"use client";

import { useEffect, useRef, useState } from "react";
import { COUNTRIES, type Country } from "./countries";

type GameMode = "flag-to-country" | "country-to-flag";
type GameStage = "home" | "playing" | "results";

type Round = {
  target: Country;
  options: Country[];
};

type AnswerRecord = {
  country: Country;
  correct: boolean;
};

const ROUND_COUNT = 10;
const POINTS_PER_CORRECT = 100;

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function makeOptions(target: Country): Country[] {
  const sameRegion = shuffled(
    COUNTRIES.filter(
      (country) =>
        country.region === target.region && country.code !== target.code,
    ),
  );
  const elsewhere = shuffled(
    COUNTRIES.filter(
      (country) =>
        country.region !== target.region && country.code !== target.code,
    ),
  );
  const distractors = [...sameRegion.slice(0, 2), ...elsewhere.slice(0, 2)];

  if (distractors.length < 4) {
    const existingCodes = new Set([
      target.code,
      ...distractors.map((country) => country.code),
    ]);
    distractors.push(
      ...shuffled(
        COUNTRIES.filter((country) => !existingCodes.has(country.code)),
      ).slice(0, 4 - distractors.length),
    );
  }

  return shuffled([target, ...distractors]);
}

function makeGame(): Round[] {
  return shuffled(COUNTRIES)
    .slice(0, ROUND_COUNT)
    .map((target) => ({ target, options: makeOptions(target) }));
}

function Flag({
  country,
  className = "",
}: {
  country: Country;
  className?: string;
}) {
  return (
    <img
      src={`/flags/${country.code.toLowerCase()}.svg`}
      className={`country-flag ${className}`}
      alt=""
      width={320}
      height={240}
      aria-hidden="true"
    />
  );
}

export default function Home() {
  const [stage, setStage] = useState<GameStage>("home");
  const [mode, setMode] = useState<GameMode>("flag-to-country");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const answerLocked = useRef(false);
  const advanceLocked = useRef(false);

  const currentRound = rounds[roundIndex];
  const answered = selectedCode !== null;
  const selectedIsCorrect =
    answered && selectedCode === currentRound?.target.code;

  function startGame(nextMode: GameMode) {
    setMode(nextMode);
    setRounds(makeGame());
    setRoundIndex(0);
    setSelectedCode(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setAnswers([]);
    answerLocked.current = false;
    advanceLocked.current = false;
    setStage("playing");
  }

  function chooseAnswer(country: Country) {
    if (!currentRound || answerLocked.current) return;
    answerLocked.current = true;
    const isCorrect = country.code === currentRound.target.code;

    setSelectedCode(country.code);
    setAnswers((current) => [
      ...current,
      { country: currentRound.target, correct: isCorrect },
    ]);

    if (isCorrect) {
      const nextStreak = streak + 1;
      setScore((current) => current + POINTS_PER_CORRECT);
      setCorrectCount((current) => current + 1);
      setStreak(nextStreak);
      setBestStreak((current) => Math.max(current, nextStreak));
    } else {
      setStreak(0);
    }
  }

  function nextRound() {
    if (!answered || advanceLocked.current) return;
    advanceLocked.current = true;

    if (roundIndex === ROUND_COUNT - 1) {
      setStage("results");
      return;
    }

    setRoundIndex((current) => current + 1);
    setSelectedCode(null);
    answerLocked.current = false;
    advanceLocked.current = false;
  }

  function returnHome() {
    setStage("home");
    setSelectedCode(null);
    answerLocked.current = false;
    advanceLocked.current = false;
  }

  useEffect(() => {
    if (stage !== "playing" || answered || !currentRound) return;

    function handleKeyDown(event: KeyboardEvent) {
      const optionIndex = Number(event.key) - 1;
      if (
        Number.isInteger(optionIndex) &&
        optionIndex >= 0 &&
        optionIndex < currentRound.options.length
      ) {
        chooseAnswer(currentRound.options[optionIndex]);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [answered, currentRound, stage]);

  return (
    <div className="site-shell">
      <header className="topbar">
        <button className="brand-button" type="button" onClick={returnHome}>
          <span className="brand-mark" aria-hidden="true">
            ✈
          </span>
          <span>
            <strong>Passport Dash</strong>
            <small>Flags around the world</small>
          </span>
        </button>
        <div className="trip-facts" aria-label="Game format">
          <span>10 stops</span>
          <span>5 choices</span>
          <span>1 passport</span>
        </div>
      </header>

      <main>
        {stage === "home" && (
          <section className="home-screen" aria-labelledby="home-title">
            <div className="hero-copy">
              <p className="eyebrow">Your next trip starts here</p>
              <h1 id="home-title">How well do you know the world?</h1>
              <p className="hero-intro">
                Match flags and countries across ten quick stops. Every right
                answer earns a fresh passport stamp.
              </p>

              <div className="flight-path" aria-hidden="true">
                <span className="route-stop is-filled">1</span>
                <span className="route-line" />
                <span className="route-plane">✈</span>
                <span className="route-line" />
                <span className="route-stop">10</span>
              </div>
            </div>

            <div className="mode-panel" aria-label="Choose a game mode">
              <div className="mode-panel-heading">
                <span className="ticket-label">Choose your route</span>
                <span className="trip-length">About 2 minutes</span>
              </div>

              <button
                className="mode-card"
                type="button"
                onClick={() => startGame("flag-to-country")}
              >
                <span className="mode-visual flag-stack" aria-hidden="true">
                  <Flag country={COUNTRIES.find((item) => item.code === "JP")!} />
                  <Flag country={COUNTRIES.find((item) => item.code === "BR")!} />
                  <Flag country={COUNTRIES.find((item) => item.code === "KE")!} />
                </span>
                <span className="mode-copy">
                  <span className="mode-number">Route 01</span>
                  <strong>Flag → Country</strong>
                  <span>See a flag and choose its country.</span>
                </span>
                <span className="mode-arrow" aria-hidden="true">
                  →
                </span>
              </button>

              <button
                className="mode-card"
                type="button"
                onClick={() => startGame("country-to-flag")}
              >
                <span className="mode-visual country-postcard" aria-hidden="true">
                  <small>Next stop</small>
                  <strong>JAPAN</strong>
                  <span>35.7° N</span>
                </span>
                <span className="mode-copy">
                  <span className="mode-number">Route 02</span>
                  <strong>Country → Flag</strong>
                  <span>See a country and choose its flag.</span>
                </span>
                <span className="mode-arrow" aria-hidden="true">
                  →
                </span>
              </button>
            </div>

            <aside className="passport-cover" aria-label="Passport Dash game card">
              <span className="passport-kicker">Global explorer</span>
              <span className="passport-globe" aria-hidden="true">
                ◎
              </span>
              <strong>Passport</strong>
              <span className="passport-subtitle">Quiz edition</span>
              <div className="passport-stamps" aria-hidden="true">
                <span>JP</span>
                <span>BR</span>
                <span>KE</span>
              </div>
            </aside>
          </section>
        )}

        {stage === "playing" && currentRound && (
          <section className="game-screen" aria-labelledby="question-title">
            <div className="game-hud">
              <div>
                <p className="eyebrow">
                  {mode === "flag-to-country"
                    ? "Name that country"
                    : "Find that flag"}
                </p>
                <h2>
                  Stop {roundIndex + 1} of {ROUND_COUNT}
                </h2>
              </div>
              <div className="hud-scores" aria-label="Current game stats">
                <span>
                  <small>Score</small>
                  <strong>{score}</strong>
                </span>
                <span>
                  <small>Streak</small>
                  <strong>{streak}</strong>
                </span>
                <span>
                  <small>Stamps</small>
                  <strong>{correctCount}</strong>
                </span>
              </div>
            </div>

            <div className="route-progress" aria-label="Round progress">
              {Array.from({ length: ROUND_COUNT }, (_, index) => (
                <span
                  key={index}
                  className={
                    index < roundIndex
                      ? "progress-stop is-complete"
                      : index === roundIndex
                        ? "progress-stop is-current"
                        : "progress-stop"
                  }
                >
                  {index < roundIndex ? "✓" : index + 1}
                </span>
              ))}
            </div>

            <div className="quiz-card">
              <div className="question-panel">
                <span className="ticket-label">
                  Destination {String(roundIndex + 1).padStart(2, "0")}
                </span>
                {mode === "flag-to-country" ? (
                  <>
                    <h1 id="question-title">Which country flies this flag?</h1>
                    <div className="flag-frame">
                      <Flag
                        country={currentRound.target}
                        className="flag-prompt"
                      />
                      <span className="sr-only">Mystery country flag</span>
                    </div>
                  </>
                ) : (
                  <>
                    <h1 id="question-title">Find the flag of</h1>
                    <div className="country-prompt">
                      <span className="country-name">
                        {currentRound.target.name}
                      </span>
                      <span>{currentRound.target.region}</span>
                    </div>
                  </>
                )}
                <p className="keyboard-hint">Press 1–5 or tap an answer.</p>
              </div>

              <div className="answers-panel">
                <div className="answer-grid" aria-label="Answer choices">
                  {currentRound.options.map((country, index) => {
                    const isCorrect =
                      answered && country.code === currentRound.target.code;
                    const isSelected = selectedCode === country.code;
                    const isWrong = answered && isSelected && !isCorrect;
                    const flagAnswer = mode === "country-to-flag";
                    const answerClass = [
                      "answer-button",
                      flagAnswer ? "flag-choice" : "",
                      isCorrect ? "is-correct" : "",
                      isWrong ? "is-wrong" : "",
                      answered && !isCorrect && !isSelected ? "is-dimmed" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");
                    const answerLabel = flagAnswer
                      ? answered
                        ? `${index + 1}. ${country.name}${isCorrect ? ", correct answer" : isWrong ? ", your answer, incorrect" : ""}`
                        : `Flag option ${index + 1}`
                      : `${index + 1}. ${country.name}`;

                    return (
                      <button
                        key={country.code}
                        className={answerClass}
                        type="button"
                        onClick={() => chooseAnswer(country)}
                        disabled={answered}
                        aria-label={answerLabel}
                      >
                        <span className="answer-index">{index + 1}</span>
                        {flagAnswer ? (
                          <>
                            <Flag country={country} className="flag-option" />
                            {answered && (
                              <span className="revealed-country">
                                {country.name}
                              </span>
                            )}
                          </>
                        ) : (
                          <span className="country-option">{country.name}</span>
                        )}
                        {isCorrect && (
                          <span className="answer-mark" aria-hidden="true">
                            ✓
                          </span>
                        )}
                        {isWrong && (
                          <span className="answer-mark" aria-hidden="true">
                            ×
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="feedback-area" aria-live="polite">
                  {!answered ? (
                    <p>Choose carefully—your first answer is locked in.</p>
                  ) : (
                    <>
                      <div
                        className={`feedback-message ${selectedIsCorrect ? "is-correct" : "is-wrong"}`}
                      >
                        <span className="feedback-icon" aria-hidden="true">
                          {selectedIsCorrect ? "✓" : "×"}
                        </span>
                        <span>
                          <strong>
                            {selectedIsCorrect
                              ? "Passport stamped!"
                              : "Not quite this time."}
                          </strong>
                          <small>
                            {selectedIsCorrect
                              ? `${currentRound.target.name} earns you ${POINTS_PER_CORRECT} points.`
                              : `The correct answer is ${currentRound.target.name}.`}
                          </small>
                        </span>
                      </div>
                      <button
                        className="next-button"
                        type="button"
                        onClick={nextRound}
                      >
                        {roundIndex === ROUND_COUNT - 1
                          ? "See trip summary"
                          : "Next stop"}
                        <span aria-hidden="true">→</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {stage === "results" && (
          <section className="results-screen" aria-labelledby="results-title">
            <div className="results-passport">
              <span className="ticket-label">Journey complete</span>
              <p className="eyebrow">Final travel log</p>
              <h1 id="results-title">
                {correctCount >= 9
                  ? "World-class explorer!"
                  : correctCount >= 7
                    ? "Seasoned traveler!"
                    : correctCount >= 4
                      ? "Great first journey!"
                      : "Your passport is just getting started!"}
              </h1>
              <p>
                You matched {correctCount} of {ROUND_COUNT} destinations in{" "}
                {mode === "flag-to-country"
                  ? "Flag → Country"
                  : "Country → Flag"}
                .
              </p>

              <div className="final-score">
                <span>
                  <small>Score</small>
                  <strong>
                    {score} <em>/ {ROUND_COUNT * POINTS_PER_CORRECT}</em>
                  </strong>
                </span>
                <span>
                  <small>Accuracy</small>
                  <strong>{correctCount * 10}%</strong>
                </span>
                <span>
                  <small>Best streak</small>
                  <strong>{bestStreak}</strong>
                </span>
              </div>

              <div className="stamp-book" aria-label="Round results">
                {answers.map((answer, index) => (
                  <span
                    key={`${answer.country.code}-${index}`}
                    className={`result-stamp ${answer.correct ? "is-earned" : "is-missed"}`}
                    title={`${answer.country.name}: ${answer.correct ? "correct" : "missed"}`}
                  >
                    {answer.correct ? (
                      <>
                        <Flag country={answer.country} />
                        <small>{answer.country.code}</small>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true">—</span>
                        <small>{answer.country.code}</small>
                      </>
                    )}
                  </span>
                ))}
              </div>

              {answers.some((answer) => !answer.correct) && (
                <div className="missed-list">
                  <strong>Destinations to revisit</strong>
                  <span>
                    {answers
                      .filter((answer) => !answer.correct)
                      .map((answer) => answer.country.name)
                      .join(" · ")}
                  </span>
                </div>
              )}

              <div className="results-actions">
                <button
                  className="primary-button"
                  type="button"
                  onClick={() => startGame(mode)}
                >
                  Play this route again
                </button>
                <button
                  className="secondary-button"
                  type="button"
                  onClick={returnHome}
                >
                  Switch game mode
                </button>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer>
        <span>65 real countries</span>
        <span aria-hidden="true">•</span>
        <span>Accurate bundled flags</span>
        <span aria-hidden="true">•</span>
        <span>No sign-in required</span>
      </footer>
    </div>
  );
}
