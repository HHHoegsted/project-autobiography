# Development workflow

HH is the product owner and a contributing developer. Work may be
delegated to an agent, implemented by HH or developed together.
Respect the division of work HH chooses for each assignment.

Use `AGENTS.md` for shared application contracts and
`docs/agentic-architecture.md` for specialist responsibilities,
delegation and handovers. The quality gates and corrective iteration
limits are defined in `docs/roadmap.md`.

## Starting work

Read the current work item and any relevant handover. Inspect the
repository status and current branch before making changes.

Determine whether the current branch belongs to the assigned work.
When a fresh branch is needed, create one from an up-to-date `main`.
Preserve uncommitted changes and existing work. If they prevent a safe
branch change, report the situation to HH.

## Establish the assignment

Start from HH's current request and any work item they identify.
Inspect relevant repository files before asking for information
the project already contains.

Match the response to the request. A question calls for an answer,
a review calls for findings, and an implementation request authorises
changes within its stated scope. A roadmap entry describes future work.

For substantial work, clarify the intended outcome, scope and observable
acceptance criteria. Surface assumptions that would materially change the
result. If HH has already settled a decision, carry it forward.

## Plan and obtain approval

Once HH agrees on the requirements, prepare a plan proportionate to the
work. Identify who owns each deliverable, which decisions other work
depends on and how the team will verify the result.

Begin substantial implementation when HH approves the plan. An instruction
to implement an existing plan supplies that approval. A direct, bounded
request with a clear outcome can proceed without a separate planning
exchange.

Within approved scope, the person or agent doing the work makes routine
implementation decisions. Bring changes in product behaviour, architecture
or scope back to HH when they affect an agreed decision.

## Delegate by expertise

HH may work directly with any specialist. When coordination is needed,
the Manager selects the smallest team that can deliver and independently
verify the outcome.

Each assignment identifies the outcome, acceptance criteria, relevant
files or decisions, ownership and expected evidence. Include any work HH
is doing personally so that another contributor preserves it.

Give each file one writer at a time. Parallel work is appropriate when
ownership is disjoint and contributors agree on their shared interface.

## Implement and verify

Deliver one approved work item at a time. Apply the instructions scoped
to the files being changed. Use a relevant skill when it provides an
established procedure. Choose tools according to the evidence required.

Verify the result through its normal entry point. For example, an API test
can establish that a draft project is excluded from a response. To verify
keyboard navigation, exercise the journey in the running website.

For substantial changes, give the Technical Reviewer and Product Verifier
the approved criteria and information needed to inspect the result.
Each records an initial assessment independently. Apply the relevant
quality gates from the roadmap and carry unresolved findings into any
corrective iteration.

If verification is blocked, identify the affected criterion, what was
observed and what remains unknown. Reserve a passing verdict for behaviour
that was actually verified.

## Close the work item

Give HH enough evidence to make an acceptance decision. Report the
outcome, checks performed, material findings and remaining limitations.
For small tasks, a brief result and its verification are sufficient.

Clean up temporary resources created for the assignment. Preserve existing
services, volumes, data and uncommitted changes. Identify any temporary
resource that remains and explain why.

Record durable decisions in their maintained project documents. Use the
Second Brain checkpoint when the work produces reusable knowledge or a
handover worth preserving. Confirm any external write before reporting
that the knowledge was saved.

HH decides when to accept the work, commit, push or publish. Completion
of one assignment does not authorise the next roadmap item.