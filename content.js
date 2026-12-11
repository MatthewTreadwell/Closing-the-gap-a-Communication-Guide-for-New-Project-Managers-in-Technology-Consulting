/* Content for the PM Communication Handbook practice site.
   Everything here is drawn from the handbook text. Edit freely: the engine in app.js
   renders whatever is in this file. Exercise types:
   reveal | quiz | sort | order | table | calc | rate                                    */
window.PMH = {
  sections: [
    /* ------------------------------------------------------------------ 1.0 */
    {
      id: 's1', num: '1.0', short: 'Stakeholders', accent: '#0f766e', minutes: 10,
      title: 'Identify and communicate with each stakeholder',
      idea: 'Each stakeholder plays a unique part in the success of your project, but there are hidden expectations for how often you will need to contact them and in what format.',
      exercises: [
        {
          id: 's1-predict', type: 'reveal', phase: 'Predict', title: 'Commit to a guess', minutes: 1,
          why: 'Guessing before you see the answer (even a wrong guess) makes the correct answer stick better than reading it cold.',
          prompt: 'Picture a typical IT consulting project. Which stakeholder group do you expect wants the <b>least contact</b>, and which wants the <b>most technical detail</b>? Write it down before you reveal the answer.',
          model: '<b>Least contact:</b> the Project Sponsor. Sponsors almost always prefer infrequent, high-level updates.<br><b>Most technical detail:</b> the Client Lead. Client Leads prefer frequent and more technical explanations.<br><br>Treat both as <i>hypotheses to test at kickoff</i>, not rules. Experience level and loci of control change what people want.'
        },
        {
          id: 's1-chart', type: 'table', phase: 'Practice', title: 'Build the communication chart', minutes: 4,
          why: 'Generating a plan yourself, then comparing it to a model, builds the skill of making these calls. Reading a finished chart does not.',
          prompt: 'A consulting team is helping a client migrate from several legacy databases to a new cloud system. The <b>Project Sponsor</b> approves the investment, the <b>Client Lead</b> owns requirements and sign-off, <b>End Users</b> will adopt the new workflow, and the <b>QA Team</b> will test the migrated data and integrations. Use a Power–Interest grid to choose a priority, then pick a method and frequency that fit.',
          options: {
            priority: ['High', 'Medium', 'Low'],
            method: [
              'Concise executive email or steering-committee update',
              'Weekly working meeting + written decision log',
              'Demos, user-testing sessions and release notes',
              'Technical test-planning sessions + defect tracker',
              'Ad hoc chat messages only'
            ],
            freq: [
              'Monthly, or at key decisions',
              'Weekly, and after major decisions',
              'At pilot and rollout milestones',
              'Weekly, rising to daily during active testing',
              'Only when something goes wrong'
            ]
          },
          rows: [
            { name: 'Project Sponsor', model: { priority: 'High', method: 0, freq: 0 } },
            { name: 'Client Lead',     model: { priority: 'High', method: 1, freq: 1 } },
            { name: 'End Users',       model: { priority: 'Medium', method: 2, freq: 2 } },
            { name: 'QA Team',         model: { priority: 'High', method: 3, freq: 3 } }
          ],
          note: 'These are starting points, not universal rules. The project’s power–interest context and each person’s preferences may change the plan. If your answer differs, the useful question is whether you can justify it for this scenario.'
        },
        {
          id: 's1-quiz', type: 'quiz', phase: 'Practice', title: 'Apply it: when patterns meet people', minutes: 2,
          why: 'Scenario questions force you to use the idea in a situation, not just recognise it.',
          questions: [
            {
              q: 'Your Project Sponsor asks at kickoff for a weekly, detailed technical report. The usual pattern says sponsors want infrequent, high-level updates. What do you do?',
              options: [
                { t: 'Politely refuse. Sponsors always prefer short, infrequent updates.', ok: false, why: 'The pattern is a hypothesis, not a rule. This person has told you something different.' },
                { t: 'Follow their stated preference, record it in the communication chart, and re-check depth and frequency as the project goes on.', ok: true, why: 'Stakeholders vary in experience and locus of control. Their stated preference beats the general pattern, and the chart is where you capture it.' },
                { t: 'Send a one-line email every month anyway, since that is the norm.', ok: false, why: 'Ignoring a direct request risks the relationship and the hidden expectation you were trying to uncover.' }
              ]
            },
            {
              q: 'What does a Power–Interest grid do well, and what does it <i>not</i> tell you?',
              options: [
                { t: 'It prioritises where to spend communicative effort, but not depth, method or frequency.', ok: true, why: 'Exactly why the handbook recommends a chart with all four columns: priority, depth, method and frequency.' },
                { t: 'It tells you the method and frequency for every stakeholder.', ok: false, why: 'It only sorts stakeholders by power and interest, which feeds “Priority”.' },
                { t: 'It replaces the need for a kickoff conversation.', ok: false, why: 'Preferences are collected from a representative of each group during kickoff.' }
              ]
            }
          ]
        },
        {
          id: 's1-recall-list', type: 'recalllist', phase: 'Recall', title: 'List the 11 stakeholder groups from memory', minutes: 2,
          why: 'Free recall (pulling information out of memory) is one of the strongest ways to build durable memory. Do it before you peek.',
          prompt: 'Without scrolling back, list every stakeholder group you can think of on a typical IT consulting project. Then check yourself against the list.',
          items: [
            'Project Sponsor', 'Project Manager (you)', 'Project Team Members', 'Business Analysts',
            'Quality Assurance Team', 'End Users', 'IT Support Team', 'Vendors / Suppliers',
            'Regulatory Bodies', 'Client Lead', 'Contractors or Subcontractors'
          ],
          note: 'The first nine come from Smith (2025). Client Lead and Contractors/Subcontractors are the two extra roles Tristancho (2025) adds for consulting.'
        },
        {
          id: 's1-recall', type: 'reveal', phase: 'Recall', title: 'Recall: what goes in the chart, and when?', minutes: 1,
          prompt: 'What four characteristics should your communication chart capture, and when do you collect them?',
          model: '<b>Priority, depth, method and frequency</b> of communication.<br>Collect preferences during the <b>kickoff meeting</b> by asking a representative from each stakeholder group.'
        }
      ]
    },

    /* ------------------------------------------------------------------ 2.0 */
    {
      id: 's2', num: '2.0', short: 'Audiences', accent: '#4f46e5', minutes: 12,
      title: 'Tailor your messages to each audience and stakeholder',
      idea: 'Stakeholders require different levels of technicality and different subject matter. Tailoring your communication increases your credibility, and the buy-in and satisfaction of stakeholders.',
      exercises: [
        {
          id: 's2-predict', type: 'reveal', phase: 'Predict', title: 'Predict: can one message serve everyone?', minutes: 1,
          why: 'Predicting first surfaces what you already believe, so the handbook’s answer either confirms or corrects it.',
          prompt: 'Your project charter will be read by employees who will use the new system, executives who vote on funding, and a union. Can one message satisfy all of them? What would you do?',
          model: 'Usually not as written. These groups span internal and external people and often have <b>different or competing interests</b>. Tailor the written message so each applicable audience sees <i>how the project furthers its own goals</i>. The World Bank example below does this for two audiences inside a single sentence.'
        },
        {
          id: 's2-audiences', type: 'sort', phase: 'Practice', title: 'Sort the audiences', minutes: 3,
          why: 'Sorting examples into categories builds the mental model you use to spot audiences in real documents (Hoffman & Ford, 2009).',
          prompt: 'Assign each example to one of the four audience types. Pick a type for every item, then check.',
          buckets: [
            { id: 'functional', label: 'Functional', short: 'Functional', desc: 'help the organization function day-to-day' },
            { id: 'diffused',   label: 'Diffused',   short: 'Diffused',   desc: 'further removed, but still influential' },
            { id: 'enabling',   label: 'Enabling',   short: 'Enabling',   desc: 'set the organization up with what it needs to operate' },
            { id: 'normative',  label: 'Normative',  short: 'Normative',  desc: '“peers” facing similar challenges' }
          ],
          items: [
            { t: 'Employees', to: 'functional', why: 'They keep the organization running day to day.' },
            { t: 'Human rights interest groups', to: 'diffused', why: 'Removed from daily operations but able to influence perception.' },
            { t: 'Legislative bodies', to: 'enabling', why: 'They set up the conditions and authority the organization operates under.' },
            { t: 'Industry competitors', to: 'normative', why: 'Peers who face similar challenges.' },
            { t: 'Investors', to: 'enabling', why: 'They supply what the organization needs to operate.' },
            { t: 'Customers', to: 'functional', why: 'Part of day-to-day functioning.' },
            { t: 'Alumni', to: 'diffused', why: 'Further removed, yet still influential.' },
            { t: 'A similarly sized university', to: 'normative', why: 'A peer organization facing similar challenges.' },
            { t: 'Suppliers', to: 'functional', why: 'They help the organization function day to day.' },
            { t: 'Entrepreneurs', to: 'enabling', why: 'Listed in the handbook as an enabling audience.' },
            { t: 'Unions', to: 'diffused', why: 'Further removed from the organization, but can still be influential.' }
          ]
        },
        {
          id: 's2-worldbank', type: 'sort', phase: 'Practice', title: 'Read it like a rhetorician: the World Bank sentence', minutes: 3,
          why: 'This is the evaluative reading step from the handbook: ask “what does the author want each reader to believe?” Doing it yourself transfers to documents you meet at work.',
          prompt: 'World Bank (2018) wrote: <i>“For the moment, Government information technology (IT) systems are duplicative, costly, and not interconnected. Thus, the goal for the authorities is to bring government systems under one integrated platform to reduce maintenance and operating cost.”</i><br>The document plays the role of a project charter. Label what each part is doing.',
          buckets: [
            { id: 'pain', label: 'Names a valid pain point', short: 'Pain point' },
            { id: 'functional', label: 'Appeals to functional audiences', short: 'Appeals: functional' },
            { id: 'enabling', label: 'Appeals to enabling audiences', short: 'Appeals: enabling' }
          ],
          items: [
            { t: '“Government IT systems are duplicative, costly, and not interconnected.”', to: 'pain', why: 'It names a real problem with the existing system that stakeholders already feel.' },
            { t: '“…bring government systems under one integrated platform…”', to: 'functional', why: 'Everyday users of the system save the effort of recording and managing data in multiple places.' },
            { t: '“…to reduce maintenance and operating cost.”', to: 'enabling', why: 'Government executives who vote to authorise the project care about cost.' }
          ]
        },
        {
          id: 's2-quiz', type: 'quiz', phase: 'Practice', title: 'Reduce noise and build credibility', minutes: 3,
          why: 'These questions put you in the PM’s seat: you choose the wording, then see why it works or fails.',
          questions: [
            {
              q: 'You are assigning a data-migration task to a subcontractor from a different discipline. Which message best reduces <b>noise</b>?',
              options: [
                { t: '“Please handle the migration by Friday. You’ve done this before, right?”', ok: false, why: 'It assumes shared meaning. Nothing tells you how they will interpret “handle” or “migration”.' },
                { t: '“Since our legacy databases are new to you, here is what ‘migration complete’ means on this project: … In your own words, what will you deliver and by when?”', ok: true, why: 'It adds details for what you know about their situation and asks them to repeat back their understanding, so mismatches surface quickly.' },
                { t: '“Attached is the 30-page spec. Let me know if you have questions.”', ok: false, why: 'Volume is not clarity, and you never check what they understood.' },
                { t: '“Just follow the usual process.”', ok: false, why: 'For someone from another discipline, the “usual process” is exactly the part they do not share.' }
              ]
            },
            {
              q: 'You know very little about a new stakeholder’s situation. What is the best first move?',
              options: [
                { t: 'Assume they think like the last stakeholder you worked with.', ok: false, why: 'People’s experiences and roles shape how they perceive communication, so assumptions invite noise.' },
                { t: 'Ask about their experience on similar projects and what work they were responsible for.', ok: true, why: 'This is the handbook’s suggestion. It shows you how to tailor details to avoid misinterpretation.' },
                { t: 'Send them your standard template and wait for objections.', ok: false, why: 'This is not tailoring, and silence is not confirmation of understanding.' }
              ]
            },
            {
              q: 'You are writing for executives who will vote on funding. Which sentence is most likely to land as <b>credible</b>?',
              options: [
                { t: '“This is simply the best solution available.”', ok: false, why: 'An assertion with no logic or evidence behind it.' },
                { t: '“Consolidating onto one platform reduces maintenance and operating cost. [reputable statistic with source]”', ok: true, why: 'It pairs a logical solution aligned with the audience’s goal with a reputable statistic.' },
                { t: '“Everyone is really excited about this project!”', ok: false, why: 'Enthusiasm is not an appeal to their goals.' },
                { t: '“Trust us. We’ve done this many times.”', ok: false, why: 'Asks for trust instead of earning it with logic or evidence.' }
              ]
            }
          ]
        },
        {
          id: 's2-recall', type: 'reveal', phase: 'Recall', title: 'Recall: noise', minutes: 2,
          prompt: 'Define <b>noise</b>, then name three things you can do in verbal communication to reduce it.',
          model: '<b>Noise</b> is anything that changes the meaning of communication on its journey from encoder to receiver.<br><br>Reduce it by: (1) <b>adding details</b> that address how a stakeholder’s known role and experience might make them misread you; (2) <b>asking about their experience</b> on similar projects and what they were responsible for when you don’t know; (3) <b>asking them to repeat back</b> their understanding of their responsibilities or expectations.'
        }
      ]
    },

    /* ------------------------------------------------------------------ 3.0 */
    {
      id: 's3', num: '3.0', short: 'Gaps & resistors', accent: '#b45309', minutes: 14,
      title: 'Close the gaps in instruction and expectations',
      idea: 'Your team’s shared understanding of the project’s goals can diverge for several reasons. Asserting how work should be done, and identifying and talking to resistors, keeps the whole team on the same page.',
      exercises: [
        {
          id: 's3-predict', type: 'reveal', phase: 'Predict', title: 'Predict: what went wrong?', minutes: 1,
          why: 'Diagnosing a gap before you learn the fix helps you recognise the same pattern at work.',
          prompt: 'A consultant’s supervisor gave her only examples of past work as guidance. She presented an Excel file to the client, who expected a PowerPoint. Why might that have happened, and what was missing?',
          model: 'Examples alone left the expectations <b>implicit</b>. She filled the gaps with her own assumptions about format. Examples are a good <i>first</i> step, but they work best alongside an assessment of the person’s experience, how much authority to use, and any restrictions the task must respect.'
        },
        {
          id: 's3-order', type: 'order', phase: 'Practice', title: 'Put the task-setup steps in order', minutes: 2,
          why: 'Ordering a procedure forces you to understand why each step sets up the next.',
          prompt: 'Before a team member works independently, you should set expectations. Put these three steps in the recommended order using the arrows, then check.',
          items: [
            { t: 'Find examples of the deliverable from previous similar projects.', why: 'This creates an initial expectation of the deliverable’s format, contents and tone between you and the team member.' },
            { t: 'Assess their experience with similar tasks and choose how much authority to use.', why: 'More experience suits subordinate-centered leadership. Less experience suits boss-centered leadership (Tannenbaum & Schmidt).' },
            { t: 'Investigate and detail the restrictions: compliance forms already signed, quality bar, government rules, AI use.', why: 'Be familiar with what employees have already acknowledged, so you minimise redundancy.' }
          ]
        },
        {
          id: 's3-tsc', type: 'sort', phase: 'Practice', title: 'How much authority should you use?', minutes: 2,
          why: 'Applying the continuum to concrete people makes it a decision tool instead of a diagram you recognise.',
          prompt: 'Using the Tannenbaum and Schmidt continuum, decide whether each team member needs more structure or more freedom on this task.',
          buckets: [
            { id: 'boss', label: 'More structure (boss-centered)', short: 'More structure' },
            { id: 'sub', label: 'More freedom (subordinate-centered)', short: 'More freedom' }
          ],
          items: [
            { t: 'A rotating subcontractor from another discipline who has never seen this workflow', to: 'boss', why: 'Less experience in the subject area performs better with the structured support of boss-centered leadership.' },
            { t: 'A senior analyst who has delivered several near-identical deliverables', to: 'sub', why: 'More experience in the subject area tends to prefer subordinate-centered leadership.' },
            { t: 'A new hire on their first consulting project', to: 'boss', why: 'Limited experience means they benefit from clear direction.' },
            { t: 'A teammate with deep experience in this exact subject area', to: 'sub', why: 'Experienced members want and use more freedom.' }
          ]
        },
        {
          id: 's3-ai', type: 'quiz', phase: 'Practice', title: 'Case: Deloitte and the AI-hallucinated sources', minutes: 2,
          why: 'Cases make abstract advice concrete. Here the cost of an unstated expectation was a partial refund on a $290,000 job.',
          context: 'In October 2025, Deloitte was caught using AI-hallucinated sources in a welfare report for the Australian government. The error reached the final publication and led to a partial refund (Paoli, 2025).',
          questions: [
            {
              q: 'Which expectations should a project manager state up front so this is less likely to happen? Select <b>all</b> that apply.',
              multi: true,
              options: [
                { t: 'The quality standard the final deliverable must meet', ok: true, why: 'Consulting work is often high profile, so a pristine quality bar should be explicit.' },
                { t: 'How rigorously AI-generated content must be reviewed before it ships', ok: true, why: 'Asserting the level of rigor for AI-generated content is more important than ever.' },
                { t: 'What a rigorous review looks like, demonstrated rather than just described', ok: true, why: 'The handbook says to assert <i>and demonstrate</i> the level of rigor.' },
                { t: 'What restrictions staff already acknowledged (e.g., AI-use and compliance forms), so you add to them rather than repeat them', ok: true, why: 'Firms often have employees sign these during onboarding. Knowing them minimises redundancy.' },
                { t: 'That fluent-sounding AI output can be trusted as written', ok: false, why: 'Fluent output is exactly how fabricated sources slip through.' },
                { t: 'That each team member should work out AI norms on their own', ok: false, why: 'This is the unclear-expectation gap the case illustrates.' }
              ]
            }
          ]
        },
        {
          id: 's3-resistors', type: 'quiz', phase: 'Practice', title: 'Spot and handle a resistor', minutes: 3,
          why: 'Recognising signs and choosing a response are separate skills, so this exercise trains both.',
          questions: [
            {
              q: 'Which of these are signs that someone may be a <b>resistor</b>? Select all that apply.',
              multi: true,
              options: [
                { t: 'Uncooperative body language or communication', ok: true, why: 'One of the handbook’s listed signs.' },
                { t: 'Reluctance to participate', ok: true, why: 'One of the handbook’s listed signs.' },
                { t: 'Expressing negativity about the project', ok: true, why: 'One of the handbook’s listed signs.' },
                { t: 'Delivers tasks on schedule', ok: false, why: 'Not a sign of resistance.' },
                { t: 'Asks clarifying questions about scope', ok: false, why: 'Clarifying questions are usually engagement. It is not on the handbook’s list of signs.' }
              ]
            },
            {
              q: 'In the second project meeting, a team member crosses their arms, says the new system “won’t work for our department,” and stops contributing. What do you do?',
              options: [
                { t: 'Wait. It will probably settle down as the project progresses.', ok: false, why: 'Resistors can often be identified in the first few meetings and must be addressed immediately.' },
                { t: 'Set up early one-on-one communication: explain why the project is the best solution, or learn what they know that you don’t.', ok: true, why: 'Closing the gap in understanding early greatly increases the project’s chances.' },
                { t: 'Mention it in the next status report and let the sponsor handle it.', ok: false, why: 'This delays the conversation that could close the gap.' },
                { t: 'Replace them on the team.', ok: false, why: 'Removing them loses the insight that their resistance may contain.' }
              ]
            },
            {
              q: 'In that conversation, you learn something about future users that you didn’t know. What is the best move?',
              options: [
                { t: 'Note it politely, but keep the plan unchanged.', ok: false, why: 'If they don’t feel represented, they stay a resistor.' },
                { t: 'Change the project to reflect the insight.', ok: true, why: 'A resistor who feels more represented and involved often becomes a supporter. Their insight can also improve the project.' },
                { t: 'Explain that the plan is final.', ok: false, why: 'This reinforces the perceived gap.' }
              ]
            }
          ]
        },
        {
          id: 's3-recall', type: 'reveal', phase: 'Recall', title: 'Recall: the adoption gap', minutes: 2,
          prompt: 'A project finishes on time and on budget, yet users reject it. What is this called, why does it happen, and what is the early move to prevent it?',
          model: 'The <b>adoption gap</b> (Mario Gonzalez, Fichtner, 2025). Resistors perceive the role of the new system differently, believing it is flawed or doesn’t represent them. <b>Prevent it</b> by opening conversations with resistors early. Doing so shows how to make similar stakeholders feel represented.<br><br><i>Bigger lesson:</i> how the work is done matters as much as simply meeting metrics.'
        }
      ]
    },

    /* ------------------------------------------------------------------ 4.0 */
    {
      id: 's4', num: '4.0', short: 'Metrics', accent: '#be123c', minutes: 15,
      title: 'Identify and commit to metrics',
      idea: 'Clear metrics determine when a project is complete and steer your team’s work toward the right goals.',
      exercises: [
        {
          id: 's4-predict', type: 'reveal', phase: 'Predict', title: 'Predict: fixed or flexible?', minutes: 1,
          why: 'The handbook cites experts who disagree. Taking a position first lets you weigh the arguments.',
          prompt: 'Should a project’s success metrics be fixed at the start or be allowed to change as the project runs? What would you risk either way?',
          model: '<b>Fixed:</b> protects against scope creep and gives a clear definition of “done”, but can fail to reflect unforeseeable factors like client feedback.<br><b>Adaptive:</b> handles changing circumstances, but needs a trusted process to keep it honest.<br>The handbook’s view: the ideal is likely a <b>middle ground</b>. Even large waterfall projects have change management processes.'
        },
        {
          id: 's4-sort', type: 'sort', phase: 'Practice', title: 'Which approach fits the situation?', minutes: 2,
          why: 'Matching tools to situations is the real skill. Interleaving the two approaches makes you learn when to use each, not just what each is.',
          prompt: 'Choose the metric-management approach that fits each situation best.',
          buckets: [
            { id: 'cm', label: 'Formal change management', short: 'Formal change mgmt' },
            { id: '3v', label: 'Adaptive 3-View metrics', short: 'Adaptive 3-View' }
          ],
          items: [
            { t: 'A large project with hundreds of people and a sponsor who wants formal, structured workflows', to: 'cm', why: 'Recommended for large teams and sponsors who request very formal and structured workflows.' },
            { t: 'A small, agile consulting team where client feedback keeps changing priorities', to: '3v', why: 'The 3-View framework fits small, agile teams that need adaptability.' },
            { t: 'Every proposed addition must be weighed against the current timeline and budget before approval', to: 'cm', why: 'Change management defends against scope creep by scrutinising each addition against the timeline and budget.' },
            { t: 'The client wants the team to have room to account for a day with unusually difficult customers', to: '3v', why: 'Raising the weight of Evaluation lets scores reflect circumstances rather than data alone.' }
          ]
        },
        {
          id: 's4-lab', type: 'calc', phase: 'Practice', title: '3-View lab: play with the scoring', minutes: 3,
          why: 'Manipulating the variables yourself shows how the weights change the verdict, which is hard to see from a description.',
          prompt: 'Barata and Coyle (2026) score each metric 0–100 on three views: <b>Evidence</b> (did the new system perform better than the old?), <b>Expectations</b> (did it meet predefined expectations?) and <b>Evaluation</b> (after team discussion, do the results reflect honest performance?). 50 means expectations were met. The client sets how much each view weighs. If the weighted average is 50 or more, the metric is met.',
          mode: 'sandbox',
          start: { e: 62, x: 48, v: 40, we: 1, wx: 1, wv: 1 },
          experiments: [
            'Set all three scores to 50. What is the result, and why?',
            'Set Evidence and Expectations to 40 and Evaluation to 90. Raise the Evaluation weight one step at a time. At what weight does the metric flip to “met”?',
            'Set a weight to 0. What does that say about how much the client trusts that view?'
          ],
          takeaway: 'The weights are a <b>negotiation with the client</b>, not a dial for the team. Evaluation is the view that lets honest judgement account for circumstances. Because the team scores it, it is also the view most open to wishful thinking. That is why the client sets the weights.'
        },
        {
          id: 's4-challenge', type: 'calc', phase: 'Practice', title: '3-View challenge', minutes: 2,
          why: 'A constrained problem with a right answer makes you apply the calculation instead of just exploring it.',
          prompt: 'A support-ticket metric: the team scores <b>Evidence 30</b>, <b>Expectations 40</b>, <b>Evaluation 70</b> (after discussion, the team agrees an unusually hard day dragged the numbers down). With equal weights the metric is not met. The client is willing to give the team some freedom. <b>What is the smallest whole-number weight for Evaluation (keeping the other two at 1) that makes the metric “met”?</b> Set the sliders, then submit.',
          mode: 'challenge',
          start: { e: 30, x: 40, v: 70, we: 1, wx: 1, wv: 1 },
          answer: { we: 1, wx: 1, wv: 2 },
          debrief: 'With weights 1, 1 and 2: (30 + 40 + 70×2) ÷ 4 = 52.5, so the metric is met. With equal weights it is 46.7.<br><br><b>Watch out:</b> this only works honestly if the Evaluation score truly reflects what the team found after discussion. If you ever feel tempted to push a weight just to rescue a failing metric, you are heading toward the Watermelon Effect (next exercise).'
        },
        {
          id: 's4-rate', type: 'rate', phase: 'Practice', title: 'Rate the status report honestly', minutes: 3,
          why: 'The Watermelon Effect is a habit, so practising the self-test question on realistic cases is how you build the counter-habit.',
          prompt: 'Green means healthy. Yellow means the project is falling short somewhere on budget, timeline or metrics. Red means at risk of failure. Before choosing, ask yourself the handbook’s question: <b>“If my team and I changed nothing about the way we are working, would the project remain on time, within budget, and meeting metrics?”</b>',
          scenarios: [
            { text: 'Your team is three weeks behind on the build. Budget and metrics are fine. Next month you plan to bring in two contractors, which you believe will catch the team up.', ans: 'yellow', why: 'If nothing changes, the project is not on time. Your rating should reflect the project now, not the plan. A green here would be the Watermelon Effect.' },
            { text: 'The budget is 15% over, the timeline is on track and every metric is met. You expect to recover the cost in the next phase.', ans: 'yellow', why: 'Over budget today means falling short on one dimension. The recovery is a plan, not a fact.' },
            { text: 'The project is behind schedule and over budget, a key metric is failing, there is no recovery plan, and the sponsor expects launch in two weeks.', ans: 'red', why: 'This is at risk of failure. Report it early so the sponsor is not surprised.' },
            { text: 'On time, on budget, every metric met. Nothing is falling short.', ans: 'green', why: 'The handbook doesn’t say always report yellow, only report truthfully. When everything is genuinely on track, green is correct.' }
          ]
        },
        {
          id: 's4-quiz', type: 'quiz', phase: 'Practice', title: 'When it feels awkward to report', minutes: 2,
          why: 'The hard part of honest reporting is social, not analytical. These questions rehearse that moment.',
          questions: [
            {
              q: 'You spot a small issue. You’re not sure it’s big enough to report, and you worry it will reflect poorly on you. What do experts in the field say?',
              options: [
                { t: 'Hold off until you are certain it matters.', ok: false, why: 'Waiting lets it grow until it lands as a surprise that can no longer be controlled.' },
                { t: 'Report it anyway. A conversation about a small issue is far better than a surprise later.', ok: true, why: 'This is the consensus advice in the handbook.' },
                { t: 'Fix it quietly, and report only if you fail.', ok: false, why: 'This hides the issue from the people who might help.' }
              ]
            },
            {
              q: 'Your first strategy has not worked and you plan to change how you lead the team. What is the best move?',
              options: [
                { t: 'Rate the project green because the new plan will fix it.', ok: false, why: 'Ratings should reflect the current situation, not what you plan to do.' },
                { t: 'Rate it as it stands today, and get your supervisor’s feedback on the new strategy.', ok: true, why: 'Feedback on a new strategy is more beneficial than trying to solve everything alone.' },
                { t: 'Tell no one until the new strategy has been proven.', ok: false, why: 'This is how a watermelon forms: green outside, red inside.' }
              ]
            }
          ]
        },
        {
          id: 's4-recall', type: 'reveal', phase: 'Recall', title: 'Recall: the Watermelon Effect', minutes: 2,
          prompt: 'Define the Watermelon Effect, and write down the question you should ask yourself before rating a project green. Then explain in one sentence when you would choose formal change management over 3-View.',
          model: '<b>Watermelon Effect:</b> a project rated green on the outside but red on the inside, i.e., the status report shows healthy but there is a potential issue that could grow until the project fails.<br><b>Self-test:</b> “If my team and I changed nothing about the way we are working on this project, would it remain on time, within budget, and meeting metrics?”<br><b>Change management</b> suits large teams and sponsors who require very formal, structured workflows. <b>3-View</b> suits small, agile teams that need adaptability.'
        }
      ]
    }
  ],

  /* Spaced-review cards, interleaved across sections */
  cards: [
    { id: 'c1', s: 's1', q: 'Which stakeholder typically wants the least contact, and which the most technical detail?', a: 'Project Sponsor: infrequent, high-level. Client Lead: frequent and more technical. Both are hypotheses to test at kickoff.' },
    { id: 'c2', s: 's1', q: 'What four characteristics should a communication chart capture?', a: 'Priority, depth, method and frequency of communication.' },
    { id: 'c3', s: 's1', q: 'What does the Power–Interest grid give you, and what does it leave out?', a: 'It helps prioritise your communication effort, but it doesn’t tell you the depth, method or frequency.' },
    { id: 'c4', s: 's1', q: 'When and how do you learn each stakeholder’s communication preferences?', a: 'During the kickoff meeting, by asking a representative from each stakeholder group.' },
    { id: 'c5', s: 's1', q: 'Name the two extra stakeholder roles that matter in consulting (beyond Smith’s nine).', a: 'Client Lead, and Contractors or Subcontractors (Tristancho, 2025).' },
    { id: 'c6', s: 's2', q: 'Name the four audience types (Hoffman & Ford) and what each does.', a: 'Functional: day-to-day. Enabling: set up what the org needs. Diffused: further removed but influential. Normative: peers facing similar challenges.' },
    { id: 'c7', s: 's2', q: 'Give one example each of functional, enabling and diffused audiences.', a: 'Functional: employees. Enabling: legislative bodies or investors. Diffused: unions, alumni or human rights groups.' },
    { id: 'c8', s: 's2', q: 'How did the World Bank sentence appeal to two audiences at once?', a: 'One integrated platform appeals to functional audiences (less duplicate data entry). Reduced maintenance and operating cost appeals to enabling audiences (the executives who authorise).' },
    { id: 'c9', s: 's2', q: 'What is noise?', a: 'Anything that changes the meaning of communication on its journey from encoder to receiver.' },
    { id: 'c10', s: 's2', q: 'Three ways to reduce noise in verbal communication?', a: 'Add details suited to the stakeholder’s role and experience; ask about their experience if you don’t know it; ask them to repeat back their understanding.' },
    { id: 'c11', s: 's2', q: 'Two ways to make writing land as credible?', a: 'Provide logical solutions aligned with your audience’s goals, or cite reputable statistics.' },
    { id: 'c12', s: 's3', q: 'In what order do you set expectations for a team member’s task?', a: '1) Provide examples of the deliverable. 2) Assess experience and choose how much authority to use. 3) Detail restrictions (compliance, quality, AI use).' },
    { id: 'c13', s: 's3', q: 'Who should get boss-centered leadership, and who subordinate-centered (Tannenbaum & Schmidt)?', a: 'Less experienced members: boss-centered (structured). More experienced members: subordinate-centered (more freedom).' },
    { id: 'c14', s: 's3', q: 'What went wrong in the Deloitte case, and what could PMs have done?', a: 'AI-hallucinated sources reached a final report (partial refund on a $290,000 job). PMs could have set clearer expectations for quality and for how AI-generated content is reviewed.' },
    { id: 'c15', s: 's3', q: 'What are the signs of a resistor?', a: 'Uncooperative body language or communication, reluctance to participate, expressing negativity about the project.' },
    { id: 'c16', s: 's3', q: 'When should you address a resistor, and what often happens?', a: 'As soon as you identify the signs, often in the first few meetings. By closing the gap in understanding (explaining, or learning something and changing the project), a resistor often becomes a supporter.' },
    { id: 'c17', s: 's3', q: 'What is the “adoption gap”?', a: 'A project finishes on time and on budget, yet users reject it, because stakeholders perceived the system’s role differently.' },
    { id: 'c18', s: 's4', q: 'Waterfall vs Agile: how do metrics differ?', a: 'Waterfall plans everything up front, so metrics are defined in advance and rarely adaptive. Agile builds in short sprints, so fixed metrics can miss client feedback and disruptions.' },
    { id: 'c19', s: 's4', q: 'When is formal change management a good fit, and what does it protect against?', a: 'Large teams and sponsors who want formal workflows. It defends against scope creep by weighing every addition against the current timeline and budget.' },
    { id: 'c20', s: 's4', q: 'What are the three views of the 3-View framework?', a: 'Evidence (better than the old system?), Expectations (met predefined expectations?), Evaluation (honest performance after team discussion?).' },
    { id: 'c21', s: 's4', q: 'How does 3-View decide a metric is met?', a: 'Each view is scored 0–100 (50 = meets expectations), weighted by the client. A weighted average of 50 or more means the metric is met.' },
    { id: 'c22', s: 's4', q: 'What does the tri-color rating mean?', a: 'Green: healthy. Yellow: falling short on budget, timeline or metrics. Red: at risk of failure.' },
    { id: 'c23', s: 's4', q: 'What is the Watermelon Effect?', a: 'A project rated green on the outside but red on the inside: the report looks healthy while a growing issue threatens the project.' },
    { id: 'c24', s: 's4', q: 'What question guards against the Watermelon Effect?', a: '“If my team and I changed nothing about how we are working, would the project remain on time, within budget, and meeting metrics?”' }
  ]
};
