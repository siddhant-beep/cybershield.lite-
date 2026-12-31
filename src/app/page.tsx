"use client";

import { useState } from "react";

const cases = [
  {
    title: "Unexpected password reset",
    message: "IT Support: Your mailbox will close in 15 minutes. Reply with your one-time code to keep it active.",
    actions: ["Reply with the code", "Report it and check with IT independently", "Forward it to colleagues"],
    answer: 1,
    reason: "The sender asks for a one-time code and uses a deadline to rush you. Contact IT through a known channel."
  },
  {
    title: "A new payment account",
    message: "Vendor: Our bank details changed today. Please use the attached account for the invoice due this afternoon.",
    actions: ["Call the vendor using a number already on file", "Pay the new account", "Ask the same sender to confirm"],
    answer: 0,
    reason: "A familiar sender name can hide a compromised mailbox. Verify payment changes through an independent contact."
  },
  {
    title: "Sign-in while you sleep",
    message: "Your phone shows a sign-in approval request. You have not tried to sign in.",
    actions: ["Approve to stop the alerts", "Ignore all future prompts", "Deny it and review account activity"],
    answer: 2,
    reason: "Only approve requests you initiated. Open the service directly to review sessions and report unexpected activity."
  }
];

export default function Home() {
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const current = cases[index];
  const score = answers.filter((answer, i) => answer === cases[i].answer).length;
  const answered = answers.length > index;
  const button = "rounded-xl border border-slate-600 p-4 text-left enabled:hover:border-teal-300 focus-visible:outline-2 focus-visible:outline-teal-300";

  return (
    <main className="min-h-screen bg-slate-950 px-5 py-16 text-slate-100">
      <div className="mx-auto max-w-xl">
        <p className="mb-10 font-mono tracking-widest text-teal-300">CYBERSHIELD / LITE</p>
        {current ? (
          <section aria-label="Security practice">
            <p className="text-slate-300">Scenario {index + 1} of {cases.length}</p>
            <h1 className="my-4 text-3xl font-bold">{current.title}</h1>
            <blockquote className="rounded-xl bg-slate-800 p-6 leading-7">{current.message}</blockquote>
            <h2 className="my-5 font-semibold">What would you do?</h2>
            <div className="grid gap-3">
              {current.actions.map((action, i) => (
                <button key={action} className={button} disabled={answered}
                  aria-pressed={answers[index] === i} onClick={() => setAnswers([...answers, i])}>
                  {answers[index] === i && "Your choice · "}{action}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              {answered && (
                <div className="mt-6 space-y-3">
                  <p className="font-semibold text-teal-300">{answers[index] === current.answer ? "Correct" : "Safer choice — " + current.actions[current.answer]}</p>
                  <p>{current.reason}</p>
                  <button className={button} onClick={() => setIndex(index + 1)}>
                    {index + 1 === cases.length ? "View score" : "Next scenario"}
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section aria-live="polite">
            <h1 className="mb-6 text-3xl font-bold">You scored {score} out of {cases.length}</h1>
            <button className={button} onClick={() => { setAnswers([]); setIndex(0); }}>Practice again</button>
          </section>
        )}
      </div>
    </main>
  );
}
