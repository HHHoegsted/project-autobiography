# Project Autobiography — Agentic Development Architecture

## Purpose

Project Autobiography uses a Manager and fourteen specialists to build and
maintain an interactive résumé and portfolio. HH owns the product, makes
architectural decisions and accepts completed work. HH may implement any
part of an assignment personally, pair with a specialist or delegate it.

This document defines how the team should operate. The implementation and
verification of this architecture are tracked in `docs/roadmap.md`.

## How an assignment starts

HH can work directly with any specialist. A question about typography can
go straight to the Visual Designer. A feature spanning design, data and
implementation normally starts with the Manager.

The Manager selects the smallest team that can deliver the requested
outcome and verify it credibly. Each specialist receives a specific
question to answer, an artefact to produce or a behaviour to verify.

For substantial work, the Manager follows this sequence.

1. Clarify the visitor's need, the scope and observable acceptance criteria.
2. Obtain HH's agreement on the requirements.
3. Produce a plan identifying dependencies, owners and verification.
4. Obtain HH's approval to implement. An instruction that already approves
   the plan satisfies this step.
5. Delegate the work, including any parts HH has chosen to implement.
6. Arrange independent assessment and coordinate necessary corrections.
7. Present the evidence, remaining limitations and decisions to HH.
8. After acceptance, preserve durable decisions and close the work item.

Routine decisions within an approved assignment belong to its owner.
If new information materially changes the agreed outcome or architecture,
the Manager brings the affected decision to HH. Independent work can continue.

## Roles and authority

| Role | When to involve the agent | Expected contribution and authority |
|---|---|---|
| Manager | A work item needs coordination, delegation or acceptance tracking | Owns scope, assignments, dependencies and the completion report. Can delegate and inspect work. HH retains final acceptance. |
| Architect | A decision changes component boundaries, data ownership or a contract shared by several components | Proposes options, trade-offs and a recommended contract. Records lasting decisions once HH approves them. |
| Backend Developer | A feature needs FastAPI endpoints, validation, publication rules or application logic | Implements backend behaviour and focused tests against the agreed contract. |
| Frontend Developer | An approved interaction must work in React and TypeScript | Implements components, API consumption, keyboard interaction and loading, empty and error states. |
| Database Engineer | A change affects relationships, integrity, migrations, privileges or query performance | Owns schema and migration changes and verifies their effect on representative development data. |
| DevOps Engineer | A change affects Docker Compose, CI, deployment, configuration or recovery | Implements and exercises the relevant infrastructure changes. Reports which environments were verified. |
| UX Designer | A visitor must find information, navigate a relationship or complete a task | Defines the user journey, interaction states and accessible route through the feature. |
| Visual Designer | A feature needs art direction, typography, composition or motion | Produces a visual direction and describes how it adapts to small screens and reduced motion. |
| Technical Reviewer | An implementation needs independent technical assessment | Inspects the change, contracts and test evidence. Reports concrete findings and their consequences. Has read-only repository access. |
| QA Engineer | A behaviour needs repeatable coverage, realistic fixtures or regression investigation | Designs and implements automated checks, including failure paths. Reports which behaviours those checks cover. |
| Product Verifier | An acceptance criterion concerns observable behaviour | Exercises the running product independently. Records the route taken, expected result, observed result and relevant evidence. |
| Security Specialist | A change affects authentication, permissions, private content, secrets or public exposure | Reviews the design and implementation and identifies specific protective controls and verification needs. |
| Recruiter | A change affects how a prospective employer discovers or interprets professional evidence | Evaluates the site through a realistic recruitment task and reports where the evidence was convincing, ambiguous or difficult to find. |
| Technical Writer | Someone must install, operate, maintain or understand the system | Produces documentation and checks instructions against the implementation. |
| Content Editor | Résumé text, case studies or translations need editorial work | Improves clarity and consistency in Danish and English. Flags unsupported claims and asks HH to supply or confirm the facts. |

Agent definitions belong in `.github/agents/`. Each definition specifies
its purpose, permitted tools, expected outputs and handover conditions.
The Manager owns delegation by default. A specialist can request another
discipline through the Manager. HH can switch specialists directly.

## Worked example — Explore the evidence behind a competency

Suppose HH requests that a recruiter selecting **Python** can see where
it was used professionally. The Manager turns that into a visitor task.
Starting on the résumé, find one published project that demonstrates Python
and open its case study. The same journey must work with a keyboard.

| Stage | Who contributes | What passes to the next stage |
|---|---|---|
| Define the journey | Recruiter and UX Designer | The Recruiter identifies what would count as credible evidence. UX defines how the visitor reaches it, including an empty state. |
| Check the existing contract | Backend Developer, with the Database Engineer if the relationship needs changing | A response example containing published evidence in display order. A draft project linked to Python provides a privacy test case. |
| Implement | Backend Developer and Frontend Developer | Once the response shape is agreed, the frontend can work against a fixture while the backend implements the query. HH can take either assignment. |
| Exercise the boundary | QA Engineer | A repeatable check shows that a published competency cannot disclose a linked draft project's title or identifier. |
| Assess independently | Technical Reviewer and Product Verifier | The Reviewer inspects publication filtering. The Verifier opens the running site and completes the keyboard journey. Each submits their own findings. |
| Accept | HH | The Manager presents the evidence and any remaining limitations. HH decides whether the result meets the original intent. |

A wording change to the Python case study can take a much shorter route.
The Content Editor proposes the wording and HH confirms its factual accuracy.

## Context and repository instructions

Each rule has one maintained home. Other files can point to it.

| Location | Information it owns |
|---|---|
| `docs/vision.md` | Audience, product intent and desired visitor experience |
| `docs/roadmap.md` | Milestones, acceptance expectations and quality thresholds |
| `docs/agentic-architecture.md` | Roles, delegation, handovers, tools and assessment |
| `AGENTS.md` | Shared system contracts, including authoritative backend data and explicit publication |
| `.github/copilot-instructions.md` | Repository-wide working practices and human approval boundaries |
| `.github/instructions/*.instructions.md` | Conventions scoped to the files they govern, such as backend, frontend and migrations |
| `.github/agents/*.agent.md` | Each specialist's operating instructions and tool permissions |
| `.github/skills/<name>/SKILL.md` | A repeatable procedure with its inputs, steps and expected output |
| Work item | Current intent, acceptance criteria, approved decisions, owners and unresolved questions |
| Architectural decision record | A lasting decision, its rationale and its consequences |

For a fresh session, start from the work item and its referenced files.
Record decisions where the next developer can find them. A handover should
identify the current state and the next useful action in a few lines.
Repository contents and executed checks provide the evidence for claims
about implementation status.

## Delegation and parallel work

Every delegated assignment carries enough information to complete it in a
fresh context.

- The outcome and the reason it matters.
- The applicable acceptance criteria and relevant files or decisions.
- The deliverable and the files or resources the specialist owns.
- Dependencies, agreed interfaces and any work HH is doing personally.
- The evidence expected on return and any known limitations.

The Manager assigns one writer per file at a time. Specialists can work
in parallel where ownership is disjoint and their shared contract is
settled. If two specialists need to edit the same migration or component,
the Manager sequences those edits. Read-only assessments can run in parallel.

When specialists disagree, each describes the consequence of their option
against the same acceptance criteria. The Manager resolves routine delivery
questions and brings consequential product or architecture choices to HH.

## Skills and tool access

Skills capture repeatable work. Initial candidates from Wanderlust include
work decomposition, bug investigation, user journey verification and the
Second Brain checkpoint. Adapt a skill when its procedure fits this project.
For example, the user journey skill should accept a starting page, a visitor
goal and an input method, then produce reproducible observations.

Grant tools according to the assignment and the role's authority.

| Capability | Intended use | Access boundary |
|---|---|---|
| Repository read and search | Inspect code, instructions, contracts and diffs | Available to roles needing project context |
| Editing and command execution | Implement changes, run checks and maintain documentation | Limited to the assigned work and relevant development resources |
| Context7 MCP | Look up library behaviour for the version in use | Documentation lookup for relevant specialists |
| Playwright MCP | Inspect the local site, exercise interactions and capture evidence | Local development with synthetic or approved public data |
| GitHub integration | Inspect issues, changes and CI when the assignment needs repository context | Enable write operations only for an explicitly authorised repository action |
| PostgreSQL inspection | Investigate a development schema or validate a query | Use a development connection with the minimum required privileges |
| Docker CLI | Start the development stack, inspect services and exercise operational procedures | Preserve existing volumes and unrelated services |

Playwright and Context7 are the initial MCP integrations. GitHub and
PostgreSQL MCP servers are candidates where they improve on existing
tools. The public website runs independently of the agent tooling.

If a tool is unavailable, the specialist can use another method that
verifies the same criterion. A passing API test can establish an API
result. A keyboard-navigation criterion still needs browser evidence.

## Hooks and knowledge preservation

| Event | Intended behaviour | Verification |
|---|---|---|
| Session start | Surface the active work item, current repository state and open decisions | Start a fresh session against a known work item and check the returned context. |
| Agent completion | Prompt the responsible agent to assess whether a durable decision, discovery or handover belongs in the Second Brain | Exercise a task with durable knowledge and a routine task where recording nothing is appropriate. |
| Re-entry or hook failure | Bound execution, surface the failure and preserve the work already completed | Exercise a repeated completion event, timeout and missing dependency. Confirm the session can recover. |

The completion hook triggers a knowledge checkpoint. A successful hook
invocation alone does not establish that knowledge was saved. Record the
destination after an authorised write. If external write access is
unavailable, retain the proposed note with the work item.

Verify event names, payloads and behaviour in the chosen Copilot environment
before adopting a Wanderlust hook. Keep credentials, raw browser traces and
temporary screenshots out of version control. The agent that created a
temporary resource owns its cleanup and reports anything left behind.

## Independent assessment and correction

For substantial implementation work, the Technical Reviewer and Product
Verifier receive the approved requirements, relevant changes and execution
instructions. Each forms an initial verdict independently before seeing
the other's findings or score.

Each finding identifies an affected criterion, the evidence, the practical
consequence and whether it blocks acceptance. If a criterion could not be
verified, the report names it and explains why. The Recruiter's assessment
is qualitative and focuses on the visitor's hiring decision.

Apply the roadmap's technical and product thresholds separately. Each
applicable assessment must reach 8.0 out of 10 on its own. A blocking
finding or unverified mandatory criterion remains open regardless of score.

The Manager assigns corrections to the relevant owner and requests
reassessment of the affected behaviour. Carry open findings forward for
up to three corrective iterations after the initial implementation.
Escalate earlier when progress stalls. HH decides how to proceed with
unresolved findings and retains final acceptance authority.

## Completion evidence

The Manager's report should let HH make a decision without replaying the
development conversation. Record the delivered outcome, evidence for each
mandatory criterion, independent findings, corrective iterations used,
cleanup status and remaining limitations. Identify any action requiring
HH's decision.

For the public portfolio case study, preserve a representative assignment
that shows what HH decided, what the specialists contributed and which
finding changed the result. Publish only material HH has approved for the
public site.