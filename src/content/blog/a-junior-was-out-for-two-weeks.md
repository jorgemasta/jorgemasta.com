---
title: "A junior was out for two weeks. Nobody noticed."
publishedAt: 2026-12-01
excerpt: "A junior was out for two weeks while Claude did her tasks, and her CTO didn't notice. I think that says more about the work we give juniors than about juniors."
mainImage:
  src: "/images/blog/juniors-ladder.jpg"
  alt: "Chart: employment of US software developers since November 2022. Ages 41 to 49 rose to 120.8; ages 22 to 25 fell to 83.2. Source: Stanford Digital Economy Lab."
mainVideo: "/videos/blog/juniors-ladder.mp4"
episode: "https://tokenizadospodcast.com/episodios/34-anthropic-thariq-openai-gemini-neon/"
draft: false
---

I recently talked with a few CTOs of mid-sized tech companies. They agreed on one point: an ordinary junior engineer brings nothing you wouldn't get by giving the work straight to Claude.

One of them had a junior developer out for two weeks. Claude picked up her tasks, and the CTO didn't even notice she was gone.

I think the CTOs have a point. I also think that if nobody hires juniors now, we will have a hard time finding seniors in the early 2030s. Both can be true at the same time, and I think they have the same cause.

## What her absence says about the work

I don't know exactly which tickets she had. But think about what a junior usually gets: a small bug, a new form field, a copy change. These are well-scoped tasks with a clear end, and agents are very good at them. If most of her week looked like that, it makes sense that nobody missed her.

I don't read that as a problem with her. For years we designed the junior role around small, safe tasks. You learned by repetition, and judgement came after doing those tasks thousands of times. Now agents do most of them, so juniors get fewer chances to build that judgement.

So I agree with the CTOs about junior work as we design it today. Where I disagree is about juniors themselves.

## The bottom of the ladder

After those conversations I went looking for data. In the US, employment of software developers aged 22 to 25 was about 17% below its November 2022 level in October 2026, while developers aged 41 to 49 were about 21% above, according to [Stanford's Digital Economy Lab](https://digitaleconomy.stanford.edu/project/indicators/canaries-dashboard/). The same researchers find that, across jobs exposed to AI, the fall comes mainly from hiring fewer young people rather than firing more of them. And in early 2026, only 4.5% of US software job postings were entry level, [the lowest share of any sector Indeed tracks](https://hiringlab.indeed.com/2026/07/23/the-labor-market-is-tilting-toward-seniority/).

Spain, where I live, shows a similar tension. Employment in programming and IT consulting companies hit a record 563,400 people this year, while one industry report puts the fall in demand for juniors at about a quarter ([Mobile World Capital, via Coderhouse](https://www.coderhouse.com/en/coderlibrary/programacion-bate-record-de-empleo-en-espana-pero-cae-la-demanda-junior)). The Spanish data is thinner, though, and official EU figures don't yet show fewer young IT workers here.

The drop also started before AI. US software postings had already fallen 34% during 2022, [before ChatGPT existed](https://raw.githubusercontent.com/hiring-lab/job_postings_tracker/master/US/job_postings_by_sector_US.csv), while interest rates were rising after the pandemic hiring boom. When Antonio and I talked about it on the podcast, remote companies came up. Many of them were already hiring very few juniors, probably because mentoring someone new is much harder when you don't sit next to them. My guess is that agents arrived on top of all this and made it easier for companies not to change course.

## Drive made the biggest difference

In 2025 I taught live courses on programming with AI to engineering teams, working in their own codebases. What made the biggest difference between people was drive. The people with real ambition learned much faster than the rest. My impression is that AI gave them more back for the same effort.

Research points in a similar direction, with a warning attached. In [an Anthropic study](https://www.anthropic.com/research/AI-assistance-coding-skills) with 52 engineers, most of them junior, learning a new library, the group using AI scored 50% on a comprehension test. The group without AI scored 67%. The biggest gap was in debugging, one of the skills that matters most as you become senior.

Inside the AI group, the way people used it seemed to matter a lot. Those who generated code and then asked why it worked scored around 86%. Those who handed everything over scored around 39%. Each of these groups had only two to seven people, so I read it as a hint, not proof. Still, it fits with what I saw in the courses.

<figure>
  <video class="motion-video" src="/videos/blog/juniors-drive.mp4" poster="/images/blog/juniors-drive.jpg" aria-label="Chart: comprehension quiz scores. Without AI 67%, with AI 50%. Inside the AI group, those who generated code and then asked why scored about 86%; those who delegated everything, about 39%." autoplay muted loop playsinline></video>
  <img class="motion-poster" src="/images/blog/juniors-drive.jpg" alt="Chart: comprehension quiz scores. Without AI 67%, with AI 50%. Inside the AI group, those who generated code and then asked why scored about 86%; those who delegated everything, about 39%.">
  <figcaption>Anthropic, 52 engineers learning a new library (January 2026). The usage groups had two to seven people each.</figcaption>
</figure>

The people with drive in my courses had a few habits in common:

- **They looked for answers before asking.** They still asked plenty of questions, but only after working out the possible options, so each question had a clear purpose.
- **They ran a lot of experiments.** They tried things to see what would happen instead of waiting to be told the right way.
- **They had side projects.** A place to build things on their own, outside their tickets.

I've noticed something similar in my own work. I come from frontend, and learning infrastructure with AI gave me the confidence to deploy and set up things I wouldn't have touched before. What I value most is that I can now ask questions whose answers used to come only from facing the same problem many times.

That is still different from being senior in a new area. A Thoughtworks engineer with no cloud experience [deployed five microservices to AWS in three days](https://www.thoughtworks.com/insights/blog/generative-ai/AI-is-not-just-coding-partner-it-can-be-deployment-partner) with AI-generated Terraform. The setup was too big for what it needed, and logging costs went up because of infinite retries. You still get to senior by running real systems and getting things wrong.

## For engineering leaders

1. **Review the tickets you give juniors.** If Claude can finish a task alone, give it to Claude. Give juniors the work that builds judgement: unclear problems, debugging, owning something in production, reviewing generated code.
2. **Hire for drive, and test for understanding.** In interviews, ask candidates to explain code an agent wrote. Ask what they built on their own and what they tried that didn't work.
3. **Treat junior hiring as buying seniors in advance.** [Charity Majors](https://stackoverflow.blog/2024/06/10/generative-ai-is-not-going-to-build-your-engineering-team-for-you/) puts it at seven years or more to grow a competent engineer. Not hiring juniors saves money now, but you will need those seniors later. Some companies are already going the other way: IBM [is tripling entry-level hiring](https://fortune.com/2026/02/13/tech-giant-ibm-tripling-gen-z-entry-level-hiring-according-to-chro-rewriting-jobs-ai-era/).

## For juniors

If you're starting now, the usual way in is narrower than it was a few years ago. You also have a tool that can explain almost anything to you. Nobody has measured yet whether that gets people to senior faster. These are the habits I'd copy from the people who moved fastest in my courses.

1. **Use AI to understand the code.** Generate it, then ask why it works. In the Anthropic study, people who did this scored much higher than people who delegated everything.
2. **Ask with intent.** Before you ask a senior, write down the options you see. Then ask which one they would pick and why.
3. **Build something that can break.** Side projects and experiments give you practice that is harder to get at work now.

## Bootcamps should train seniors

Bootcamps were built to produce juniors. Many are [closing or changing direction](https://coursereport.com/blog/2025-year-in-review-coding-bootcamp-news). I think they're aiming at the wrong level. My proposal is that they help people become seniors faster, with less syntax and more debugging, operations, code review and judgement. Those are the skills that are hardest to build if you delegate everything to AI. Some are already moving that way: [Codesmith](https://www.codesmith.io/blog/changing-tech-roles-in-2025) has launched an AI technical leadership programme for mid-career engineers.

I keep thinking about that junior who was out for two weeks. If we end up short of seniors in a few years, I doubt it will be because people like her had nothing to offer. More likely, we stopped giving them work they could learn from.
