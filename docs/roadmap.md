# Project Autobiography — Development Roadmap

## 1. Purpose

Project Autobiography has two complementary objectives.

1. Build an exceptional interactive professional résumé and portfolio.
2. Apply, evaluate and refine modern agentic software engineering
   practices throughout the development lifecycle.

The development process is itself part of the project's educational
and professional value.

The project should demonstrate both software engineering capabilities
and the ability to effectively orchestrate, guide and evaluate AI-assisted
software development.

The product vision is defined in docs/vision.md.

The agentic development architecture is defined in
docs/agentic-architecture.md.

## 2. Development principles

- Human-guided agentic development.
- Explicit requirements and acceptance criteria.
- Context engineering and layered instructions.
- Specialised agents with clearly defined responsibilities.
- Dynamic delegation based on required expertise.
- Reusable skills and development procedures.
- Independent technical and product verification.
- Deterministic safeguards through hooks and automated checks.
- Incremental delivery through independently verifiable work items.
- Continuous improvement of the development environment.
- Human ownership of product and architectural decisions.
- Responsible consumption of AI resources.

The project follows a hybrid development model.

The human developer may choose to implement any work item personally,
collaboratively or through delegated agent implementation.

Agents must respect this decision.

## 3. Development workflow

Each substantial work item follows the established development lifecycle.

1. Requirements clarification.
2. Human approval of requirements.
3. Implementation planning.
4. Human approval of the implementation plan.
5. Assignment of responsibilities.
6. Implementation.
7. Automated testing.
8. Independent review and verification.
9. Corrective iterations where necessary.
10. Human acceptance.
11. Documentation and knowledge preservation.

Routine implementation decisions within an approved assignment do not
require additional human approval.

The complexity of the workflow should remain proportionate to the
complexity and risk of the assignment.

Each milestone must be decomposed into manageable work items before
implementation begins.

A milestone defines an intended outcome. It does not constitute
authorisation to implement every feature within it.

---

# 0.0.1 — Context Engineering and Project Governance

## Objective

Establish the knowledge, instructions, conventions and development
principles required for consistent human-guided agentic development.

## Project documentation

- [x] Establish the product vision.
- [ ] Establish the development roadmap.
- [ ] Create the repository README.
- [ ] Document the agentic development architecture.
- [ ] Establish shared system contracts in AGENTS.md.
- [ ] Establish a structure for architectural decision records.
- [ ] Establish a consistent work item format.
- [ ] Define acceptance criteria conventions.
- [ ] Define completion requirements.
- [ ] Establish repository maintenance conventions.

## Context engineering

Establish a layered instruction architecture that provides agents with
relevant information while minimising unnecessary context consumption.

- [ ] Establish repository-wide Copilot instructions.
- [ ] Define the clarification, planning and implementation workflow.
- [ ] Establish explicit human approval boundaries.
- [ ] Define architectural instructions.
- [ ] Define backend development instructions.
- [ ] Define frontend development instructions.
- [ ] Define database development instructions.
- [ ] Define infrastructure instructions.
- [ ] Define visual design instructions.
- [ ] Define user experience instructions.
- [ ] Define domain-specific instructions.
- [ ] Define testing and verification instructions.
- [ ] Define security and privacy instructions.
- [ ] Define documentation instructions.
- [ ] Configure appropriate file-specific instruction scopes.
- [ ] Establish consistent terminology.
- [ ] Eliminate unnecessary duplication between context files.
- [ ] Establish responsibility for maintaining instruction files.

## Context management

- [ ] Define which information belongs in permanent instructions.
- [ ] Define which information belongs in project documentation.
- [ ] Define which information belongs in individual work items.
- [ ] Define which information belongs in reusable skills.
- [ ] Define which information belongs in agent definitions.
- [ ] Establish procedures for starting new development sessions.
- [ ] Establish procedures for transferring work between sessions.
- [ ] Establish procedures for recovering from context degradation.
- [ ] Verify that relevant instructions are loaded correctly.

## Architecture and decision management

- [ ] Establish the initial application architecture.
- [ ] Document confirmed technology choices.
- [ ] Document outstanding architectural decisions.
- [ ] Establish architectural decision record conventions.
- [ ] Establish dependency selection principles.
- [ ] Define development and production boundaries.
- [ ] Establish versioning conventions.

## Acceptance criteria

- The project vision and roadmap are documented.
- Development principles are established.
- The responsibility of each context file is clear.
- Instructions are applied to relevant files.
- Architectural decisions can be traced to their rationale.
- A new development session can establish the necessary project context
  without relying on previous conversations.

---

# 0.0.2 — Specialist Agents and Orchestration

## Objective

Establish a virtual software development team consisting of specialised
agents with clearly defined responsibilities, authority, expertise,
tool access and communication requirements.

The Manager is the primary orchestration agent.

The human developer retains authority over all product decisions,
architectural decisions and final acceptance.

## Management and architecture

- [ ] Manager agent.
- [ ] Architect agent.

### Manager

Responsible for:

- Requirements coordination.
- Work decomposition.
- Implementation coordination.
- Specialist selection.
- Task delegation.
- Progress monitoring.
- Acceptance criteria tracking.
- Quality gate evaluation.
- Corrective iteration management.
- Escalation to the human developer.
- Completion reporting.

### Architect

Responsible for:

- System architecture.
- Technical feasibility.
- Architectural decision support.
- Component boundaries.
- Integration contracts.
- Dependency evaluation.
- Long-term maintainability.
- Technical work decomposition.
- Identification of architectural risks.

## Engineering

- [ ] Backend Developer agent.
- [ ] Frontend Developer agent.
- [ ] Database Engineer agent.
- [ ] DevOps Engineer agent.

### Backend Developer

Responsible for:

- Python development.
- FastAPI implementation.
- Business logic.
- Application services.
- API contracts.
- Data validation.
- Backend error handling.
- Backend implementation tests.

### Frontend Developer

Responsible for:

- React development.
- TypeScript implementation.
- Component architecture.
- Application state.
- API integration.
- Interactive visualisations.
- Animation implementation.
- Frontend implementation tests.

### Database Engineer

Responsible for:

- PostgreSQL database design.
- Entity relationships.
- Data integrity.
- Database normalisation.
- Schema migrations.
- Query optimisation.
- Database privileges.
- Data lifecycle management.

### DevOps Engineer

Responsible for:

- Docker and Docker Compose.
- Development environments.
- Build processes.
- Continuous integration.
- Deployment automation.
- Configuration management.
- Operational monitoring.
- Backup and restoration procedures.
- Infrastructure documentation.

## Creative design

- [ ] UX Designer agent.
- [ ] Visual Designer agent.

### UX Designer

Responsible for:

- User journeys.
- Information architecture.
- Navigation.
- Interaction design.
- Discoverability.
- Accessibility.
- Responsive behaviour.
- Usability evaluation.

### Visual Designer

Responsible for:

- Art direction.
- Visual identity.
- Typography.
- Colour palettes.
- Composition.
- Animation direction.
- Visual hierarchy.
- Design consistency.
- Creative presentation concepts.

## Quality assurance

- [ ] Technical Reviewer agent.
- [ ] QA Engineer agent.
- [ ] Product Verifier agent.
- [ ] Security Specialist agent.

### Technical Reviewer

Responsible for independent evaluation of:

- Technical correctness.
- Software architecture.
- Code quality.
- Maintainability.
- Reliability.
- Resource efficiency.
- Engineering standards.
- Technical debt.
- Implementation risks.

The Technical Reviewer must remain independent of implementation.

### QA Engineer

Responsible for:

- Test strategy.
- Automated regression testing.
- Integration testing.
- End-to-end testing.
- Boundary conditions.
- Failure scenarios.
- Test data management.
- Test coverage evaluation.
- Test infrastructure.

### Product Verifier

Responsible for independent evaluation of:

- Compliance with acceptance criteria.
- Functional behaviour.
- Complete user journeys.
- Visual implementation.
- Accessibility.
- Responsive behaviour.
- Perceived performance.
- User-facing error handling.

The Product Verifier should exercise the running application through
browser interaction whenever applicable.

### Security Specialist

Responsible for:

- Authentication design review.
- Authorisation design review.
- Privacy considerations.
- Sensitive information handling.
- Dependency risk assessment.
- Configuration review.
- Application security review.
- Production readiness assessment.

## Product and communication

- [ ] Recruiter agent.
- [ ] Technical Writer agent.
- [ ] Content Editor agent.

### Recruiter

Responsible for evaluating the public website from the perspective
of prospective employers and recruiters.

Areas of evaluation include:

- First impressions.
- Professional credibility.
- Competency discoverability.
- Clarity of employment history.
- Relevance of professional achievements.
- Professional positioning.
- Accessibility of contact information.
- Suitability of downloadable résumés.
- Potential barriers to recruitment.

The Recruiter provides independent qualitative feedback.

### Technical Writer

Responsible for:

- Technical documentation.
- Installation instructions.
- Operational documentation.
- Architectural decision records.
- API documentation.
- Technical case studies.
- Developer onboarding documentation.

### Content Editor

Responsible for:

- Professional résumé language.
- Personal storytelling.
- Content structure.
- Danish and English language quality.
- Terminology consistency.
- Readability.
- Tone of voice.
- Communication of professional achievements.

The Content Editor must never invent qualifications, employment
history, achievements, measurements or professional experience.

## Agent orchestration

- [ ] Establish the Manager as the primary orchestration agent.
- [ ] Define individual agent responsibilities.
- [ ] Define individual agent authority.
- [ ] Define individual agent tool permissions.
- [ ] Define individual agent output requirements.
- [ ] Define specialist selection criteria.
- [ ] Establish a delegation matrix.
- [ ] Establish context handover requirements.
- [ ] Establish communication conventions.
- [ ] Establish independent evaluation procedures.
- [ ] Establish procedures for conflicting recommendations.
- [ ] Establish procedures for parallel assignments.
- [ ] Prevent conflicting concurrent file modifications.
- [ ] Establish bounded corrective iterations.
- [ ] Establish escalation procedures.
- [ ] Establish resource ownership and cleanup requirements.
- [ ] Establish consistent completion reports.
- [ ] Evaluate appropriate model selection for individual roles.

## Dynamic delegation

The Manager must engage the smallest team capable of completing
the assignment to the required quality.

Specialists must be selected according to:

- Required expertise.
- Technical complexity.
- Business complexity.
- Architectural impact.
- User-facing impact.
- Security and privacy implications.
- Verification requirements.
- Dependencies between assignments.

Every delegated assignment must have a clearly defined purpose,
scope, expected outcome and acceptance criteria.

Agents must receive sufficient context to perform their assignment
independently.

Independent reviewers must not receive the conclusions or scores
of other reviewers before completing their initial assessment.

## Acceptance criteria

- All fifteen agents are defined and discoverable.
- Responsibilities and authority are clearly documented.
- Agents have access to appropriate tools.
- The Manager can select relevant specialists.
- Agents can complete bounded assignments independently.
- Independent evaluation can be performed.
- Conflicting recommendations can be escalated.
- Simple assignments do not require unnecessary orchestration.
- Agent delegation has been demonstrated using controlled assignments.

---

# 0.0.3 — Skills, Tools, Hooks and Workflow Verification

## Objective

Complete the agentic development environment by establishing reusable
procedures, external integrations, deterministic safeguards and
knowledge management.

## Skills

Develop reusable skills where recurring development activities justify
a standardised procedure.

### Development skills

- [ ] Requirements clarification.
- [ ] Work decomposition.
- [ ] Implementation planning.
- [ ] Architectural decision recording.
- [ ] Bug investigation.
- [ ] Database migration.
- [ ] Development environment verification.

### Quality assurance skills

- [ ] Technical code review.
- [ ] User journey verification.
- [ ] Accessibility verification.
- [ ] Responsive design verification.
- [ ] Regression verification.
- [ ] Recruitment perspective evaluation.

### Knowledge management skills

- [ ] Second Brain knowledge preservation.
- [ ] Structured development handover.
- [ ] Development session preparation.
- [ ] Release documentation.

Existing reusable skills should be evaluated before developing
project-specific alternatives.

Skills should contain procedures, supporting references, templates
and executable resources where appropriate.

## Model Context Protocol

Establish controlled access to external development tools.

### Initial integrations

- [ ] Configure Playwright MCP.
- [ ] Configure Context7 MCP.
- [ ] Verify browser interaction.
- [ ] Verify technical documentation retrieval.
- [ ] Establish agent-specific MCP access.

### Additional integrations for evaluation

- [ ] Evaluate GitHub MCP.
- [ ] Evaluate PostgreSQL MCP.
- [ ] Evaluate Docker-related tooling.
- [ ] Evaluate design and visual inspection tooling.

### Integration management

- [ ] Define MCP selection criteria.
- [ ] Evaluate MCP against equivalent command-line tools.
- [ ] Document configuration requirements.
- [ ] Establish credential management.
- [ ] Restrict database integrations to appropriate environments.
- [ ] Establish resource cleanup procedures.
- [ ] Prevent generated MCP artefacts from entering version control.
- [ ] Verify tool availability and failure behaviour.

MCP integrations must remain optional for running the application.

## Hooks

Implement deterministic safeguards around agent behaviour.

### Session management

- [ ] Establish a session-start project status check.
- [ ] Evaluate a start-of-day knowledge retrieval hook.
- [ ] Establish a completion-time knowledge checkpoint.

### Development safeguards

- [ ] Evaluate protection of sensitive configuration files.
- [ ] Evaluate safeguards against accidental secret exposure.
- [ ] Evaluate safeguards against destructive operations.
- [ ] Evaluate automatic formatting after file modifications.
- [ ] Evaluate validation of generated files.
- [ ] Evaluate completion-time quality checks.

### Knowledge management

- [ ] Establish a Second Brain completion checkpoint.
- [ ] Establish criteria for preserving durable knowledge.
- [ ] Prevent unnecessary knowledge repository updates.

### Hook reliability

- [ ] Establish timeout handling.
- [ ] Establish deterministic failure behaviour.
- [ ] Prevent recursive hook execution.
- [ ] Verify successful and unsuccessful execution paths.
- [ ] Document dependencies and platform compatibility.
- [ ] Verify compatibility with the selected agent environment.

Hooks must have predictable behaviour.

Hooks must not silently perform destructive operations, publish
information or modify external repositories without appropriate
authorisation.

Critical safeguards must also be enforced through appropriate
application, infrastructure or CI controls.

## Second Brain integration

- [ ] Establish Project Autobiography in the Second Brain.
- [ ] Establish project overview documentation.
- [ ] Establish architectural decision documentation.
- [ ] Establish development knowledge documentation.
- [ ] Establish operational runbook conventions.
- [ ] Establish procedures for recording outstanding work.
- [ ] Establish procedures for preserving reusable discoveries.
- [ ] Establish a start-of-day development routine.
- [ ] Establish an end-of-day development routine.

## Workflow verification

Exercise the complete agentic development environment using controlled
assignments before substantial application development begins.

- [ ] Verify requirements clarification.
- [ ] Verify implementation planning.
- [ ] Verify human approval boundaries.
- [ ] Verify specialist selection.
- [ ] Verify agent delegation.
- [ ] Verify independent context handling.
- [ ] Verify parallel task execution where appropriate.
- [ ] Verify technical review.
- [ ] Verify product verification.
- [ ] Verify corrective iterations.
- [ ] Verify escalation when acceptance criteria cannot be satisfied.
- [ ] Verify resource cleanup.
- [ ] Verify knowledge preservation.
- [ ] Verify completion reporting.

## Resource management

- [ ] Establish baseline AI resource consumption.
- [ ] Evaluate model selection by assignment type.
- [ ] Identify unnecessary context consumption.
- [ ] Identify unnecessary agent invocations.
- [ ] Evaluate the cost of corrective iterations.
- [ ] Establish procedures for recognising unproductive agent loops.
- [ ] Document opportunities for workflow optimisation.

## Acceptance criteria

- Required development skills are available.
- Required MCP integrations are operational.
- Hooks have been exercised and verified.
- Knowledge management procedures are operational.
- A representative work item has completed the entire workflow.
- Independent quality assessments have been demonstrated.
- Resource cleanup has been verified.
- The development environment is ready for application development.

---

# 0.1.0 — Application Foundation

## Objective

Establish a working, locally deployable application and demonstrate
the initial visual direction.

## Infrastructure

- [ ] Establish the application directory structure.
- [ ] Configure Docker Compose.
- [ ] Configure persistent PostgreSQL storage.
- [ ] Establish environment-based configuration.
- [ ] Establish separate migration and runtime database privileges.
- [ ] Establish application health checks.
- [ ] Configure development logging.
- [ ] Establish automated quality checks.
- [ ] Establish continuous integration.
- [ ] Establish development startup and shutdown procedures.

## Backend

- [ ] Initialise the Python backend.
- [ ] Configure FastAPI.
- [ ] Configure SQLAlchemy.
- [ ] Configure Alembic.
- [ ] Establish database connectivity.
- [ ] Establish versioned API endpoints.
- [ ] Establish OpenAPI documentation.
- [ ] Establish consistent error handling.
- [ ] Establish backend testing infrastructure.

## Frontend

- [ ] Initialise React and TypeScript.
- [ ] Configure Vite and Tailwind CSS.
- [ ] Establish the visual design system.
- [ ] Establish typography and colour palettes.
- [ ] Establish responsive navigation.
- [ ] Implement the initial landing page.
- [ ] Establish frontend and backend communication.
- [ ] Establish the internationalisation foundation.
- [ ] Establish frontend testing infrastructure.
- [ ] Establish browser-based testing infrastructure.

## Creative direction

- [ ] Develop alternative visual concepts.
- [ ] Evaluate concepts against the product vision.
- [ ] Establish the preferred creative direction.
- [ ] Establish animation principles.
- [ ] Establish accessibility requirements.
- [ ] Establish the initial visitor experience.
- [ ] Perform an independent recruiter assessment.

## Acceptance criteria

- The application starts through Docker Compose.
- The frontend communicates with the backend.
- The backend communicates with PostgreSQL.
- The landing page demonstrates the approved visual direction.
- Local development is documented.
- Automated quality checks are operational.
- The complete agentic development workflow has been exercised.

---

# 0.2.0 — Résumé Data and Administration

## Objective

Establish a single authoritative source of professional information.

## Professional information

- [ ] Personal information.
- [ ] Professional title.
- [ ] Professional summary.
- [ ] Employment history.
- [ ] Responsibilities.
- [ ] Professional achievements.
- [ ] Education.
- [ ] Certifications.
- [ ] Individual courses.
- [ ] Technical competencies.
- [ ] Professional competencies.
- [ ] Projects.
- [ ] Spoken languages.
- [ ] Personal interests.
- [ ] Contact information.
- [ ] Professional profiles.
- [ ] Professional references.

## Data architecture

- [ ] Relationships between content entities.
- [ ] Multilingual content storage.
- [ ] Publication status.
- [ ] Display ordering.
- [ ] Content validation.
- [ ] Referential integrity.
- [ ] Media management.
- [ ] Repeatable development seed data.

## Administration

- [ ] Authentication.
- [ ] Administrative authorisation.
- [ ] Private administration interface.
- [ ] Content creation and editing.
- [ ] Relationship management.
- [ ] Publication management.
- [ ] Content preview.
- [ ] Translation management.

## Public presentation

- [ ] Public read-only API.
- [ ] Conventional database-driven résumé presentation.
- [ ] Personal introduction.
- [ ] Professional summary.
- [ ] About me section.
- [ ] Contact information.
- [ ] Professional profile links.

## Acceptance criteria

- Professional information can be maintained without changing code.
- Published content is available through the public website.
- Unpublished content remains inaccessible to public visitors.
- Relationships are maintained consistently.
- A complete conventional résumé can be presented.
- Administrative operations require appropriate authentication.

---

# 0.3.0 — Interactive Career Timeline

## Objective

Present professional development as an engaging chronological journey.

## Features

- [ ] Interactive employment timeline.
- [ ] Expandable employment details.
- [ ] Educational milestones.
- [ ] Professional achievements.
- [ ] Technology associations.
- [ ] Related project navigation.
- [ ] Career progression visualisation.
- [ ] Timeline filtering.
- [ ] Accessible alternative presentation.
- [ ] Mobile-friendly timeline interaction.
- [ ] Direct links to individual career entries.

## Acceptance criteria

- Visitors can explore the complete employment history.
- Related competencies and projects are discoverable.
- Conventional résumé information remains easily accessible.
- The timeline accurately represents overlapping employment periods.
- The timeline is usable with keyboard navigation.

---

# 0.4.0 — Competency Explorer

## Objective

Demonstrate professional competencies through evidence and relationships.

## Features

- [ ] Interactive knowledge graph.
- [ ] Competency categories.
- [ ] Relationship visualisation.
- [ ] Interactive filtering.
- [ ] Competency detail panels.
- [ ] Related employment history.
- [ ] Related education.
- [ ] Related projects.
- [ ] Evidence-based competency presentation.
- [ ] Accessible list-based alternative.
- [ ] Direct links to individual competencies.

## Acceptance criteria

- Visitors can explore how individual competencies have been applied.
- Relationships are generated from authoritative application data.
- The visualisation remains usable across supported devices.
- Competencies are supported by relevant professional evidence.
- Arbitrary proficiency percentages are avoided.

---

# 0.5.0 — Project Portfolio

## Objective

Demonstrate engineering capabilities through detailed case studies
and interactive demonstrations.

## Features

- [ ] Project overview and filtering.
- [ ] Individual project pages.
- [ ] Problem descriptions and motivations.
- [ ] Technical architecture.
- [ ] Interactive architecture diagrams.
- [ ] Technology associations.
- [ ] Engineering challenges.
- [ ] Outcomes and measurable impact.
- [ ] Lessons learned.
- [ ] Retrospective engineering decisions.
- [ ] Public repository links.
- [ ] Interactive demonstrations using synthetic data.
- [ ] Project Autobiography's own case study.

## Agentic engineering showcase

- [ ] Present the development methodology.
- [ ] Present the agent architecture.
- [ ] Visualise agent responsibilities and delegation.
- [ ] Explain context engineering.
- [ ] Present selected reusable skills.
- [ ] Explain MCP integrations.
- [ ] Demonstrate deterministic safeguards.
- [ ] Present examples of independent quality assessments.
- [ ] Document human involvement and decision-making.
- [ ] Present lessons learned from agentic development.

## Acceptance criteria

- Visitors can understand both the problems and their solutions.
- Technical visitors can explore implementation decisions.
- Professional confidentiality is preserved.
- Project information is maintained through administration.
- The role of AI-assisted development is presented accurately.

---

# 0.6.0 — Résumé Generation

## Objective

Generate professional traditional résumés from the same information
used by the interactive website.

## Features

- [ ] PDF generation.
- [ ] Print-optimised layouts.
- [ ] Text-selectable output.
- [ ] Applicant tracking system compatibility.
- [ ] Danish and English output.
- [ ] Configurable content selection.
- [ ] Preview functionality.
- [ ] Public résumé download.
- [ ] Administrative generation controls.
- [ ] Consistent document typography.
- [ ] Appropriate page-break handling.

## Acceptance criteria

- Generated résumés reflect current published information.
- Documents are suitable for printing and digital distribution.
- Generated content remains consistent with website content.
- Text extraction preserves meaningful reading order.
- Private information is excluded from public downloads.

---

# 0.7.0 — Interactive Experience

## Objective

Introduce memorable interactions that reflect professional identity
and personality.

## Interactive terminal

- [ ] Simulated interactive terminal.
- [ ] Command discovery and help.
- [ ] Command history.
- [ ] Autocomplete.
- [ ] Résumé exploration through terminal commands.
- [ ] Project exploration.
- [ ] Easter eggs.

## Visual experience

- [ ] Purposeful background animations.
- [ ] Animated career statistics.
- [ ] Automation-inspired interactions.
- [ ] Interactive transitions.
- [ ] Subtle technical references.
- [ ] Reduced-motion alternatives.

## Technical transparency

- [ ] Technical transparency page.
- [ ] Public API exploration.
- [ ] Application architecture visualisation.
- [ ] Application version information.
- [ ] Selected operational metrics.
- [ ] Public source code references where appropriate.

## Acceptance criteria

- Interactive features provide meaningful additional experiences.
- Conventional navigation remains available.
- Terminal commands cannot execute operating system commands.
- Public technical information reveals no sensitive details.
- Animation does not interfere with usability.

---

# 0.8.0 — Internationalisation and Personalisation

## Objective

Provide a complete experience for different audiences and languages.

## Internationalisation

- [ ] Complete Danish translation.
- [ ] Complete English translation.
- [ ] Language switching.
- [ ] Locale-aware date and number formatting.
- [ ] Translation completeness validation.
- [ ] Language-specific résumé generation.
- [ ] Independent language quality review.

## Personalisation

- [ ] Light and dark themes.
- [ ] Recruiter-oriented presentation.
- [ ] Engineering-oriented presentation.
- [ ] Developer-oriented presentation.
- [ ] Full interactive exploration mode.
- [ ] Persistent visitor preferences.

## Acceptance criteria

- Both languages provide equivalent functionality.
- Visitors can change language and presentation preferences.
- Missing translations are handled deliberately.
- Presentation modes consume the same authoritative information.
- Visitor preferences do not require registration.

---

# 0.9.0 — Quality and Production Readiness

## Objective

Prepare the application for public deployment.

## Product quality

- [ ] Comprehensive accessibility review.
- [ ] Keyboard navigation verification.
- [ ] Reduced-motion verification.
- [ ] Responsive design review.
- [ ] Cross-browser verification.
- [ ] Performance profiling and optimisation.
- [ ] Search engine optimisation.
- [ ] Social sharing metadata.
- [ ] Independent recruiter assessment.
- [ ] Complete content review.
- [ ] Complete translation review.
- [ ] Complete visual design review.

## Technical quality

- [ ] Comprehensive technical review.
- [ ] Security and privacy review.
- [ ] Dependency review.
- [ ] Database integrity review.
- [ ] API contract review.
- [ ] Regression testing.
- [ ] Error handling verification.
- [ ] Logging review.
- [ ] Technical debt assessment.

## Operational readiness

- [ ] Database backup procedures.
- [ ] Database restoration procedures.
- [ ] Production configuration.
- [ ] Deployment automation.
- [ ] Deployment rollback procedures.
- [ ] Operational monitoring.
- [ ] Operational documentation.
- [ ] Production deployment rehearsal.

## Acceptance criteria

- Critical user journeys have been verified.
- No unresolved critical security or privacy findings remain.
- Backup and restoration procedures have been demonstrated.
- Production deployment has been rehearsed.
- Professional information has been reviewed for accuracy.
- The human product owner approves the release candidate.

---

# 1.0.0 — Public Release

## Objective

Publish Project Autobiography as a professional résumé, portfolio
and demonstration of software engineering capabilities.

## Release activities

- [ ] Production deployment.
- [ ] Domain configuration.
- [ ] HTTPS configuration.
- [ ] Operational monitoring.
- [ ] Backup scheduling.
- [ ] Final production verification.
- [ ] Release documentation.
- [ ] Project retrospective.
- [ ] Agentic engineering retrospective.

## Acceptance criteria

- The website is publicly accessible.
- All advertised functionality is operational.
- Professional information has been verified by the owner.
- Administration remains appropriately protected.
- The website is maintainable without direct source code changes.
- Operational procedures are documented.
- The human product owner approves publication.

---

# Continuous Improvement

The following activities apply throughout all milestones.

## Engineering

- Maintain code quality.
- Review architectural decisions.
- Manage technical debt.
- Maintain automated verification.
- Review security and privacy implications.
- Maintain accurate documentation.

## Agentic development

- Review context effectiveness.
- Refine agent instructions.
- Evaluate specialist responsibilities.
- Identify opportunities for reusable skills.
- Evaluate MCP integrations.
- Review hook effectiveness.
- Monitor agent resource consumption.
- Evaluate model selection.
- Evaluate delegation effectiveness.
- Identify recurring agent mistakes.
- Remove obsolete instructions and unnecessary complexity.
- Record lessons learned from agentic development.

## Knowledge management

- Maintain architectural decision records.
- Maintain project knowledge in the Second Brain.
- Preserve reusable discoveries.
- Record outstanding technical decisions.
- Maintain accurate project status.
- Maintain operational documentation.

---

# Quality Gates

Quality requirements must remain proportionate to the complexity,
risk and impact of the assigned work.

For substantial implementation work, use independent technical
and product assessments where applicable.

## Technical assessment

- Minimum technical quality score of 8.0 out of 10.
- No unresolved blocking technical findings.
- No unverified mandatory technical acceptance criteria.
- No known critical regressions.

## Product assessment

- Minimum product quality score of 8.0 out of 10.
- No unresolved blocking functional findings.
- No unverified mandatory product acceptance criteria.
- Relevant user journeys have been demonstrated.

## Specialist assessments

Additional assessments may be required based on the assignment.

- Security assessment.
- Accessibility assessment.
- Database integrity assessment.
- Visual design assessment.
- User experience assessment.
- Recruitment assessment.
- Content and language assessment.
- Operational readiness assessment.

## Corrective iterations

- Maximum of three corrective iterations following implementation.
- Preserve unresolved findings between iterations.
- Do not reset iteration counters by changing agents.
- Re-evaluate affected acceptance criteria after corrections.
- Stop corrective iterations when progress has stalled.
- Escalate unresolved blocking findings to the human developer.

## Assessment integrity

- Technical and product scores must remain separate.
- Scores must not be averaged to achieve acceptance.
- Scores must not be rounded upwards to achieve acceptance.
- Numerical scores cannot override blocking findings.
- Independent assessments must remain independent.
- Unverified requirements must be identified explicitly.
- Resource cleanup must be confirmed.
- Exceptions must be documented and approved by the human developer.

Numerical assessments support human decision-making.

The human product owner retains final acceptance authority.

---

# Guiding Principle

Computers can propose. Humans decide.