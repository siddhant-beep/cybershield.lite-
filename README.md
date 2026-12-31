# CyberShield Lite

Practice responding to three fictional security incidents in a Next.js app. Choose one response per scenario, read the explanation, then review your score and retry. Answers stay in React state and reset on refresh.

## Local development

Run `npm ci` followed by `npm run dev` and open [localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` before deployment.

The [scenario list and quiz](src/app/page.tsx) use zero-based answer indexes. Each case has a message, three options and a reason for the recommended action. The exercise uses simulated messages and needs no mailbox access.
