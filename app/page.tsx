"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { COUNTRIES, type Country, type Region } from "./countries";

type GameMode = "flag-to-country" | "country-to-flag";
type GameStage = "home" | "playing" | "results";
type RegionSelection = "World" | Region;
type Difficulty = "easy" | "medium" | "hard";

type Round = {
  target: Country;
  options: Country[];
};

type AnswerRecord = {
  country: Country;
  correct: boolean;
};

const MAX_ROUND_COUNT = 10;
const POINTS_PER_CORRECT = 100;
const REGIONS: { value: Region; slug: string }[] = [
  { value: "North America", slug: "north-america" },
  { value: "South America", slug: "south-america" },
  { value: "Europe", slug: "europe" },
  { value: "Africa", slug: "africa" },
  { value: "Asia", slug: "asia" },
  { value: "Oceania", slug: "oceania" },
];
const DIFFICULTIES: {
  value: Difficulty;
  label: string;
  optionCount: 2 | 4 | 6;
  note: string;
}[] = [
  { value: "easy", label: "Easy", optionCount: 2, note: "Two quick picks" },
  {
    value: "medium",
    label: "Medium",
    optionCount: 4,
    note: "Four possible stops",
  },
  {
    value: "hard",
    label: "Hard",
    optionCount: 6,
    note: "Six tricky choices",
  },
];

function shuffled<T>(items: T[]): T[] {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function makeOptions(
  target: Country,
  selectedRegion: RegionSelection,
  optionCount: number,
): Country[] {
  const distractorCount = optionCount - 1;
  const primaryPool = COUNTRIES.filter(
    (country) =>
      country.code !== target.code &&
      country.region ===
        (selectedRegion === "World" ? target.region : selectedRegion),
  );
  const primaryCount =
    selectedRegion === "World"
      ? Math.min(Math.ceil(distractorCount / 2), primaryPool.length)
      : Math.min(distractorCount, primaryPool.length);
  const distractors = shuffled(primaryPool).slice(0, primaryCount);
  const usedCodes = new Set([
    target.code,
    ...distractors.map((country) => country.code),
  ]);
  const fallback = shuffled(
    COUNTRIES.filter((country) => !usedCodes.has(country.code)),
  );

  distractors.push(
    ...fallback.slice(0, Math.max(0, distractorCount - distractors.length)),
  );

  return shuffled([target, ...distractors]);
}

function makeGame(
  selectedRegion: RegionSelection,
  optionCount: number,
): Round[] {
  const targetPool =
    selectedRegion === "World"
      ? COUNTRIES
      : COUNTRIES.filter((country) => country.region === selectedRegion);
  const targets = shuffled(targetPool).slice(
    0,
    Math.min(MAX_ROUND_COUNT, targetPool.length),
  );

  return targets.map((target) => ({
    target,
    options: makeOptions(target, selectedRegion, optionCount),
  }));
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
  const [selectedRegion, setSelectedRegion] =
    useState<RegionSelection>("World");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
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
  const difficultyConfig =
    DIFFICULTIES.find((item) => item.value === difficulty) ?? DIFFICULTIES[1];
  const regionCountryCount =
    selectedRegion === "World"
      ? COUNTRIES.length
      : COUNTRIES.filter((country) => country.region === selectedRegion).length;
  const tripStopCount = Math.min(MAX_ROUND_COUNT, regionCountryCount);
  const accuracy =
    rounds.length > 0 ? Math.round((correctCount / rounds.length) * 100) : 0;
  const accuracyRatio = rounds.length > 0 ? correctCount / rounds.length : 0;

  function startGame(nextMode: GameMode) {
    setMode(nextMode);
    setRounds(makeGame(selectedRegion, difficultyConfig.optionCount));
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

    if (roundIndex === rounds.length - 1) {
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
          <span>{selectedRegion === "World" ? "Whole world" : selectedRegion}</span>
          <span>{difficultyConfig.optionCount} choices</span>
          <span>{tripStopCount} stops</span>
        </div>
      </header>

      <main>
        {stage === "home" && (
          <section className="home-screen" aria-labelledby="home-title">
            <div className="hero-copy">
              <p className="eyebrow">Your next trip starts here</p>
              <h1 id="home-title">How well do you know the world?</h1>
              <p className="hero-intro">
                Pick a region, choose your challenge, then match flags and
                countries across up to ten quick stops.
              </p>

              <div className="flight-path" aria-hidden="true">
                <span className="route-stop is-filled">1</span>
                <span className="route-line" />
                <span className="route-plane">✈</span>
                <span className="route-line" />
                <span className="route-stop">{tripStopCount}</span>
              </div>
            </div>

            <div className="setup-panel" aria-label="Choose your trip settings">
              <div className="setup-heading">
                <span className="ticket-label">1 · Pick a destination</span>
                <span className="trip-length">
                  {regionCountryCount} countries · {tripStopCount} stops
                </span>
              </div>

              <fieldset className="region-fieldset">
                <legend>World region</legend>
                <button
                  className={`world-choice ${selectedRegion === "World" ? "is-selected" : ""}`}
                  type="button"
                  aria-pressed={selectedRegion === "World"}
                  onClick={() => setSelectedRegion("World")}
                >
                  <span aria-hidden="true">◎</span>
                  <span>
                    <strong>Whole world</strong>
                    <small>{COUNTRIES.length} countries</small>
                  </span>
                  <span className="selection-check" aria-hidden="true">
                    ✓
                  </span>
                </button>

                <div className="world-map-stage">
                  <img
                    className="world-map-image"
                    src="/world-map.svg"
                    alt=""
                    aria-hidden="true"
                  />
                  {REGIONS.map((region) => {
                    const countryCount = COUNTRIES.filter(
                      (country) => country.region === region.value,
                    ).length;
                    const isSelected = selectedRegion === region.value;

                    return (
                      <button
                        key={region.value}
                        className={`map-region map-region-${region.slug} ${isSelected ? "is-selected" : ""}`}
                        type="button"
                        aria-label={`${region.value}, ${countryCount} countries`}
                        aria-pressed={isSelected}
                        title={`${region.value} · ${countryCount} countries`}
                        onClick={() => setSelectedRegion(region.value)}
                      >
                        <span className="map-region-label">
                          <strong>{region.value}</strong>
                          <small>{countryCount} countries</small>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="region-chip-list" aria-label="Region choices">
                  {REGIONS.map((region) => {
                    const countryCount = COUNTRIES.filter(
                      (country) => country.region === region.value,
                    ).length;
                    const isSelected = selectedRegion === region.value;

                    return (
                      <button
                        key={region.value}
                        className={`region-chip ${isSelected ? "is-selected" : ""}`}
                        type="button"
                        aria-label={`${region.value}, ${countryCount} countries`}
                        aria-pressed={isSelected}
                        onClick={() => setSelectedRegion(region.value)}
                      >
                        <strong>{region.value}</strong>
                        <small>{countryCount} countries</small>
                      </button>
                    );
                  })}
                </div>

                <p className="region-summary" aria-live="polite">
                  <strong>
                    {selectedRegion === "World"
                      ? "Whole world"
                      : selectedRegion}
                  </strong>{" "}
                  selected · {tripStopCount}-stop trip from a{" "}
                  {regionCountryCount}-country pool
                </p>
              </fieldset>

              <fieldset className="difficulty-fieldset">
                <legend>2 · Choose difficulty</legend>
                <div className="difficulty-options">
                  {DIFFICULTIES.map((item) => {
                    const isSelected = difficulty === item.value;

                    return (
                      <button
                        key={item.value}
                        className={`difficulty-button ${isSelected ? "is-selected" : ""}`}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setDifficulty(item.value)}
                      >
                        <strong>{item.label}</strong>
                        <span>{item.optionCount} choices</span>
                        <small>{item.note}</small>
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            <div className="mode-panel" aria-label="Choose a game mode">
              <div className="mode-panel-heading">
                <span className="ticket-label">3 · Choose your route</span>
                <span className="trip-length">A quick trip</span>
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
                  Stop {roundIndex + 1} of {rounds.length}
                </h2>
                <p className="game-route-meta">
                  {selectedRegion === "World" ? "Whole world" : selectedRegion}
                  <span aria-hidden="true"> · </span>
                  {difficultyConfig.label}
                  <span aria-hidden="true"> · </span>
                  {difficultyConfig.optionCount} choices
                </p>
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

            <div
              className="route-progress"
              aria-label="Round progress"
              style={
                {
                  "--stop-count": rounds.length,
                } as CSSProperties
              }
            >
              {Array.from({ length: rounds.length }, (_, index) => (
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
                <p className="keyboard-hint">
                  Press 1–{currentRound.options.length} or tap an answer.
                </p>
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
                        {roundIndex === rounds.length - 1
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
                {accuracyRatio >= 0.9
                  ? "World-class explorer!"
                  : accuracyRatio >= 0.7
                    ? "Seasoned traveler!"
                    : accuracyRatio >= 0.4
                      ? "Great first journey!"
                      : "Your passport is just getting started!"}
              </h1>
              <p>
                You matched {correctCount} of {rounds.length} destinations in{" "}
                {mode === "flag-to-country"
                  ? "Flag → Country"
                  : "Country → Flag"}
                , exploring{" "}
                {selectedRegion === "World"
                  ? "the whole world"
                  : selectedRegion}
                {" "}on {difficultyConfig.label.toLowerCase()}.
              </p>

              <div className="final-score">
                <span>
                  <small>Score</small>
                  <strong>
                    {score} <em>/ {rounds.length * POINTS_PER_CORRECT}</em>
                  </strong>
                </span>
                <span>
                  <small>Accuracy</small>
                  <strong>{accuracy}%</strong>
                </span>
                <span>
                  <small>Best streak</small>
                  <strong>{bestStreak}</strong>
                </span>
              </div>

              <div
                className="stamp-book"
                aria-label="Round results"
                style={
                  {
                    "--stamp-columns": rounds.length,
                    "--stamp-columns-mobile": Math.min(rounds.length, 5),
                  } as CSSProperties
                }
              >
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
                  Change trip setup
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
