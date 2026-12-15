import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUp, Factory, Landmark, Lightbulb, PiggyBank, Receipt, Ship, ShoppingBag, Trophy, X } from "lucide-react";
import AreaNavigation from "../components/AreaNavigation";
import FlowTown from "../components/FlowTown";
import { levels } from "../data/economics";
import "../economics.css";

const icons = {
  grund: [Landmark, Factory, ShoppingBag, PiggyBank, Ship, Receipt],
  samband: [Landmark, Factory, Receipt, ShoppingBag],
};
const initial = { index: 0, solved: [], attempts: [], score: 0 };

function loadRound(storageKey) {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey)) ?? initial;
  } catch {
    return initial;
  }
}

function Mission({ level }) {
  const scenarios = level.missions;
  const maxScore = scenarios.reduce((total, scene) => total + scene.steps.length, 0);
  const storageKey = level.id === "grund" ? "eco-missions-v1" : `eco-missions-${level.id}-v1`;
  const [round, setRound] = useState(() => loadRound(storageKey));
  const { index, solved, attempts, score } = round;
  const scene = scenarios[index];
  const MissionIcon = icons[level.id][index];
  const question = scene.steps[solved.length];
  const previous = scene.steps[solved.length - 1];
  const finished = !question && index === scenarios.length - 1;
  const perfect = solved.every(Boolean);

  function save(next) {
    setRound(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Continue in memory if the browser blocks storage.
    }
  }

  function guess(choice) {
    if (choice !== question.answer) {
      save({ ...round, attempts: [...attempts, choice] });
      return;
    }
    const firstTry = attempts.length === 0;
    save({ index, attempts: [], solved: [...solved, firstTry], score: score + Number(firstTry) });
  }

  return (
      <div className="eco-layout">
        <div className="eco-board">
          <div className="eco-progress">
            <strong>Uppdrag {index + 1} av {scenarios.length}</strong>
            <span><Trophy size={17} />{score} / {maxScore} poäng</span>
          </div>
          <FlowTown step={previous} />
        </div>
        <div className="eco-panel">
          <header className="eco-head">
            <div><span className="eyebrow">Ekonominytt · Fiktivt fall</span><h2>{scene.title}</h2></div>
            <MissionIcon size={42} strokeWidth={1.7} aria-hidden="true" />
          </header>
          <p>{scene.intro}</p>
          <ol className="eco-chain" aria-label="Uppdragets tre led">
            {scene.steps.map((step, i) => {
              const solvedStep = i < solved.length;
              const ChangeIcon = step.direction > 0 ? ArrowUp : ArrowDown;
              return <li key={step.effect} data-direction={solvedStep ? step.direction : undefined} aria-current={i === solved.length ? "step" : undefined}>
                <b>{solvedStep ? <ChangeIcon size={22} strokeWidth={3} aria-hidden="true" /> : i + 1}</b>
                <span>{solvedStep ? step.effect : i === solved.length ? "Din tur" : "?"}</span>
              </li>;
            })}
          </ol>
          <div aria-live="polite" aria-atomic="true">
            {previous && <div className="eco-feedback" key={previous.flow}>
              <strong>{solved.at(-1) ? "Rätt! +1 poäng" : "Nu stämmer det!"}</strong> {previous.result}
            </div>}
            {question && <h3>{question.question}</h3>}
            {attempts.length > 0 && <div className="eco-hint"><Lightbulb size={20} /> <span><strong>Försök igen.</strong> {question.hint}</span></div>}
          </div>
          {question ? <div key={question.flow} className="eco-choices">
            {question.choices.map((item, i) =>
              <button key={item} disabled={attempts.includes(i)} onClick={() => guess(i)}>
                <b>{attempts.includes(i) ? <X size={16}/> : String.fromCharCode(65 + i)}</b>{item}
              </button>)}
          </div> : <>
            <h3>{finished ? `Alla uppdrag lösta! ${score} av ${maxScore} poäng` : perfect ? "Full pott! 3 av 3 poäng" : `Uppdraget löst! ${solved.filter(Boolean).length} av 3 poäng`}</h3>
            <button className="eco-go" onClick={() => save(finished ? initial : { ...initial, index: index + 1, score })}>
              {finished ? "Spela igen" : "Nästa uppdrag"} <ArrowRight size={18} />
            </button>
          </>}
        </div>
      </div>
  );
}

export default function EconomicsPage() {
  const [level, setLevel] = useState(() => {
    try {
      return levels.find(item => item.id === sessionStorage.getItem("eco-level")) ?? levels[1];
    } catch {
      return levels[1];
    }
  });

  function selectLevel(item) {
    setLevel(item);
    try {
      sessionStorage.setItem("eco-level", item.id);
    } catch {
      // The level can still be changed without session storage.
    }
  }

  return <>
    <AreaNavigation areaId="samhallsekonomi" />
    <section className="eco">
      <span className="eyebrow">Samhällsekonomi</span>
      <h1>Kretsloppslabbet</h1>
      <div className="eco-levels" role="group" aria-label="Svårighetsgrad">
        {levels.map((item, index) =>
          <button key={item.id} aria-pressed={level === item} onClick={() => selectLevel(item)}>
            <span aria-hidden="true">{"●".repeat(index + 1)}</span>{item.title}
          </button>)}
      </div>
      <p>{level.description} Varje rätt svar på första försöket ger en poäng.</p>
      <Mission key={level.id} level={level} />
      <details>
        <summary>Så läser du kartan</summary>
        <p>Följ pilspetsen för att se vem som får vad. En grön uppåtpil visar en ökning och en orange nedåtpil visar en minskning. Läs under kartan vad som ändras. Hushållen kan till exempel betala mer i ränta utan att spara mer.</p>
      </details>
    </section>
  </>;
}
