# Project Autobiography — Visual Experience

## Purpose

This document establishes the creative direction, visual identity and
interactive experience of Project Autobiography.

Read this document alongside docs/vision.md and the supplied visual
mockups before making significant frontend or design decisions.

The mockups communicate the intended aesthetic, composition, atmosphere
and level of ambition.

The implementation should bring these concepts to life through functional
interfaces, interactive visualisations and meaningful animation.

The desired first impression remains:

"Wow."

The desired lasting impression is:

"I would like to work with this person."

## Creative direction

The visual identity combines Scandinavian design principles, precision
engineering, mechanical craftsmanship and modern software development.

The website should feel like an interactive exhibition of my professional
life, where visitors can explore individual subjects through beautifully
crafted mechanical objects.

Every major section should have its own distinctive visual identity while
remaining recognisably part of the same experience.

The visitor should be rewarded for curiosity.

## Interpretation of the mockups

The supplied mockups are visual references for:

- Composition.
- Typography.
- Colour.
- Materials.
- Lighting.
- Visual hierarchy.
- Mechanical concepts.
- Interactive opportunities.
- Overall atmosphere.

They represent a creative direction and quality target.

Agents may improve individual design decisions when doing so strengthens
the intended experience.

All interface elements must be implemented as functional components.

Do not use screenshots of the mockups as completed website sections.

Do not embed textual content inside decorative images when it belongs
in the application interface.

Professional information in the mockups is illustrative. The application
database remains the authoritative source of professional information.

## Visual identity

### Colour palette

The primary experience should use a dark, sophisticated colour palette.

Suggested starting values:

| Purpose              | Colour  |
| -------------------- | ------- |
| Primary background   | #080A0C |
| Secondary background | #101316 |
| Primary text         | #F7F2E9 |
| Secondary text       | #B9BDBF |
| Primary accent       | #00E5E5 |
| Secondary accent     | #FF6738 |
| Metallic detail      | #B7B7B7 |
| Warm metallic detail | #B88A52 |

Use turquoise to communicate activity, selection, connections and
interactive opportunities.

Use orange sparingly for emphasis, mechanical details and moments of
visual interest.

Define colours through centralised design tokens.

Validate contrast in the implemented interface.

### Typography

Typography should be confident, expressive and highly legible.

Use a consistent typographic system containing:

- Large, bold display typography.
- Readable body typography.
- Monospaced typography for technical information.
- Restrained uppercase section labels.
- A distinctive serif HH monogram.

Potential font families include:

- Geist.
- Inter.
- DM Sans.
- IBM Plex Mono.
- JetBrains Mono.

Final typography should be selected through visual evaluation.

The oversized headings and contrasting punctuation visible in the
mockups are intentional design characteristics.

### Layout

- Use generous whitespace.
- Maintain strong alignment and visual hierarchy.
- Prefer editorial compositions with substantial visual elements.
- Use subtle horizontal and vertical separators.
- Allow important illustrations to occupy significant screen space.
- Keep navigation predictable.
- Avoid excessive card-based layouts.
- Avoid unnecessary borders, badges and decorative containers.
- Avoid generic dashboard aesthetics.
- Allow individual sections to have distinctive compositions.

## Three-dimensional visual experience

Real-time 3D rendering is explicitly encouraged.

The project owner is comfortable introducing advanced frontend
technologies to achieve the intended visual experience.

Technologies worth evaluating include:

- Three.js.
- React Three Fiber.
- Drei.
- GSAP.
- WebGL.
- WebGPU where appropriate and supported.
- Blender for original 3D asset creation.
- glTF and GLB for asset distribution.

The Visual Designer, Frontend Developer and Architect should evaluate
the appropriate implementation approach.

Technical complexity is acceptable when it produces a meaningful
improvement to the visitor experience.

### Materials

The mechanical objects should share a consistent material language.

- Brushed steel.
- Polished chrome.
- Brass.
- Copper.
- Ivory enamel.
- Dark painted metal.
- Transparent turquoise glass.
- Illuminated acrylic.
- Orange mechanical components.
- Textured paper.

Objects should appear tangible, carefully manufactured and physically
plausible.

### Lighting

Use consistent studio-inspired lighting throughout the experience.

- Dark environments.
- Soft directional lighting.
- Controlled reflections.
- Subtle contact shadows.
- Turquoise illumination.
- Warm metallic highlights.
- Restrained emissive materials.

Objects should appear integrated into the page.

### Mechanical behaviour

Mechanical objects should operate according to understandable physical
principles.

- Gears rotate around appropriate axes.
- Rollers transport material.
- Mechanical arms articulate around joints.
- Cables and connections behave consistently.
- Moving components respect their physical surroundings.
- Objects demonstrate appropriate acceleration and deceleration.
- Components should remain mechanically connected during animation.

Where possible, independently model components that need to move.

Animations should communicate how an object works.

### Interaction principles

- Objects may respond subtly to pointer movement.
- Interactive components should communicate their availability.
- Mechanical animations may invite visitor participation.
- Significant animations should generally be initiated by the visitor.
- Visitors should be able to repeat demonstrations.
- Visitors should be able to interrupt extended animations.
- Animated transitions should preserve spatial continuity.
- Sound effects must be optional and disabled by default.

Avoid excessive camera movements and continuous distracting animation.

---

## Global navigation

The website should maintain a consistent navigation structure.

### Header

The reference header contains:

- HH monogram linking to the homepage.
- Experience.
- Projects.
- Skills.
- About.
- English and Danish language selectors.
- Get in touch.

The active section should be clearly indicated.

Language selectors should use the British and Danish flags, with
accessible language names and keyboard support.

Education should be discoverable through Experience and other relevant
navigation paths.

The interactive terminal should be discoverable without dominating
the conventional navigation experience.

### Navigation behaviour

Navigation should feel fluid and responsive.

Individual sections should support direct linking, browser history
and conventional navigation.

Transitions between sections may incorporate mechanical movement,
lighting changes and object transformations where appropriate.

---

# Section experiences

## 1. Homepage

### Reference

The homepage mockup featuring an automated invoice-processing machine.

### Purpose

Introduce the person, profession and professional philosophy immediately.

### Primary content

- Name.
- Professional title.
- Geographical location.
- Personal introduction.
- Explore my work.
- Download CV.
- Interactive automation demonstration.
- Career journey overview.

### Suggested introduction

"I build software that gives people their time back."

Final wording remains subject to HH's approval.

### Signature object

A miniature automated document-processing machine.

The machine should feature:

- Incoming paper documents.
- Mechanical rollers.
- Transparent illuminated scanning components.
- Chrome and brass structural elements.
- Document transport mechanisms.
- A processed document stack.
- A separate destination for documents requiring human intervention.

### Run automation

The visitor can initiate an automation demonstration.

The machine should:

1. Activate its illuminated components.
2. Begin rotating its mechanical rollers.
3. Accept incoming documents.
4. Scan and process individual documents.
5. Route successfully processed documents to the completed stack.
6. Divert an exceptional document for human review.
7. Complete the run and return to an idle state.

The demonstration may use an illustrative workload such as ten invoices.

A compact execution summary may display:

- Documents received.
- Documents automatically processed.
- Documents requiring human review.
- Execution status.

All demonstration data must be synthetic and clearly identifiable as
a simulation.

Successful human handover may form part of a successfully completed run.

The demonstration should communicate the professional philosophy:

"Computers can propose. Humans decide."

### Career overview

Present an interactive introduction to the professional journey.

Initial chapters:

- Science.
- Team leadership.
- Digital development.
- Automation.

Selecting a chapter opens the corresponding experience.

---

## 2. Experience

### Reference

The career timeline mockup featuring mechanical representations of
different professional chapters.

### Purpose

Allow visitors to explore professional development and understand
how different experiences contributed to my current capabilities.

### Signature object

A mechanical exhibition featuring several objects mounted on a shared
rail or platform.

Suggested representations:

| Chapter             | Object                                             |
| ------------------- | -------------------------------------------------- |
| Science             | Laboratory glassware containing illuminated liquid |
| Team leadership     | A group of interconnected metal figures            |
| Digital development | A miniature computer terminal                      |
| Automation          | An articulated industrial robot arm                |

### Interaction

Selecting a chapter should bring the associated object into focus.

Possible behaviours include:

- Moving the exhibition platform.
- Rotating a mechanical carousel.
- Adjusting camera position.
- Illuminating the selected object.
- Activating a chapter-specific animation.

The selected object should exhibit meaningful behaviour.

Examples include liquid moving inside laboratory glassware, a terminal
activating or a robotic arm manipulating an object.

### Professional information

Each chapter should provide access to relevant:

- Employment periods.
- Employers.
- Positions.
- Responsibilities.
- Achievements.
- Acquired competencies.
- Related education.
- Related projects.

A chapter may contain multiple employment records.

Career chapters provide a narrative structure. Individual employment
records retain their actual dates and relationships.

---

## 3. Projects

### Reference

The selected work mockup featuring the RPA Infrastructure Monitor.

### Purpose

Demonstrate engineering capabilities through practical examples and
interactive technical demonstrations.

### Project selection

Visitors should be able to select individual projects and explore
their associated visual environment.

Each project should have a distinctive signature object or scene.

### RPA Infrastructure Monitor

Create an interactive representation of a monitoring environment.

Suggested elements include:

- Three miniature server machines.
- An MQTT broker.
- Illuminated communication channels.
- Simulated telemetry.
- CPU, memory and disk-space visualisations.

The visitor should be able to simulate an interruption.

The demonstration could show:

1. Normal communication.
2. A simulated machine outage.
3. Interrupted telemetry.
4. Detection and presentation of the missing measurements.
5. Restoration of communication.
6. Return to normal operation.

The demonstration must use synthetic infrastructure data.

### Project Wanderlust

Explore a mechanical globe or miniature planet featuring:

- Geographical markers.
- Travel inspirations.
- Connections between locations.
- Interactive rotation.
- Selected destination information.

### Project Autobiography

Present the website's own architecture and development methodology.

Potential interactive elements include:

- Frontend and backend communication.
- Database relationships.
- Application infrastructure.
- Agent orchestration.
- Specialist responsibilities.
- Quality assessments.
- Human decision points.

### Project case studies

Every project should support detailed exploration of:

- Background.
- Problem.
- Solution.
- Architecture.
- Technologies.
- Engineering challenges.
- Outcomes.
- Lessons learned.
- What I would do differently today.

Interactive demonstrations should complement the written case studies.

---

## 4. Skills

### Reference

The competency explorer featuring a turquoise glass sphere and
connected metallic spheres.

### Purpose

Allow visitors to explore professional competencies through their
relationships and practical applications.

### Signature object

An interactive three-dimensional knowledge graph.

The selected competency occupies the central position and is represented
by an illuminated turquoise glass object.

Related competencies surround it through visible mechanical or
illuminated connections.

### Interaction

Selecting a related competency should:

1. Move the selected competency into focus.
2. Reposition the previous central competency.
3. Recalculate relevant relationships.
4. Animate the transition between graph states.
5. Update the associated information panel.

The graph may support:

- Rotation.
- Zoom.
- Filtering.
- Search.
- Category selection.
- Keyboard navigation.

The graph must remain understandable as the number of competencies grows.

### Competency information

The information panel should provide:

- Competency name.
- Description.
- Practical application.
- Related technologies.
- Related employment.
- Related projects.
- Related education.

Relationships must originate from maintained application data.

Provide an accessible list view containing equivalent information.

Avoid arbitrary proficiency percentages and subjective rating bars.

---

## 5. About

### Reference

The Beyond the Code mockup featuring a mechanical globe, miniature
spacecraft and game controller.

### Purpose

Introduce the person behind the professional experience.

The section should communicate personality, curiosity, motivation
and interests.

### Signature object

A mechanical representation of personal interests.

Suggested elements include:

- A rotating turquoise glass globe.
- A mechanical orbital system.
- A miniature spacecraft.
- A retro game controller.

### Interaction

Visitors should be able to explore individual interests.

Initial possibilities include:

- Travel.
- Gaming.
- Continuous learning.
- Personal development projects.
- Technology and exploration.

Selecting an interest should activate or highlight relevant objects
and update the accompanying content.

Possible behaviours include:

- Rotating the globe to a selected destination.
- Launching a miniature spacecraft.
- Activating the game controller.
- Revealing an interactive Easter egg.

The tone should be approachable, personal and occasionally playful.

---

## 6. Education and lifelong learning

### Reference

The Still Learning mockup featuring a mechanical library.

### Purpose

Present formal qualifications, professional development and continuous
learning as an ongoing journey.

### Signature object

A miniature mechanical library incorporating:

- A rotating bookshelf.
- Physical books.
- Brass mechanisms.
- A mechanical retrieval arm.
- An open reading platform.
- An illuminated representation of the selected book.

### Interaction

Selecting an educational entry should initiate a retrieval sequence.

1. The library rotates into position.
2. The selected book becomes illuminated.
3. The retrieval mechanism collects the book.
4. The book is presented or opened.
5. The associated educational information becomes available.

The visitor should be able to select another entry without waiting
for an unnecessarily long animation.

### Educational information

Support:

- Formal education.
- Diploma programmes.
- University courses.
- Professional courses.
- Certifications.
- Independent learning.
- Current areas of study.

Where appropriate, educational entries should link to projects and
competencies that demonstrate the acquired knowledge.

The interface must accommodate a growing number of educational records
without requiring an individual 3D model for every record.

---

## 7. Contact

### Reference

The Let's Talk mockup featuring a mechanical telegraph.

### Purpose

Provide a welcoming conclusion to the professional experience and
make contacting HH straightforward.

### Signature object

A working mechanical telegraph featuring:

- A brass telegraph key.
- A turquoise glass handle.
- Copper wiring.
- A mechanical paper-feed system.
- A printed paper strip.

### Send a signal

Visitors may operate the telegraph through pointer, touch or keyboard
interaction.

Potential functionality includes:

- Short and long telegraph signals.
- Mechanical key movement.
- Illumination during activation.
- Morse code generation.
- Animated paper output.
- Optional sound effects.
- Decoding a visitor-entered message.

The telegraph is an interactive experience.

Any actual transmission of visitor information must require an explicit
and clearly communicated action.

### Contact information

Provide conventional access to:

- Email.
- GitHub.
- LinkedIn.
- Other approved professional profiles.
- Downloadable CV.

Display the professional philosophy prominently:

"Computers can propose. Humans decide."

---

## 8. Interactive terminal

### Reference

The HH Terminal mockup featuring a vintage computer terminal.

### Purpose

Provide an alternative exploration experience for technically curious
visitors.

### Signature object

A miniature vintage computer featuring:

- A curved CRT display.
- Turquoise phosphor-style illumination.
- A mechanical keyboard.
- A distinctive orange return key.
- Physical controls and indicator lights.

### Interaction

The terminal should respond visually to visitor input.

Possible behaviours include:

- Mechanical key movement.
- Cursor animation.
- Display illumination.
- Subtle CRT effects.
- Animated command execution.

### Commands

Potential commands include:

    help
    whoami
    experience
    education
    skills
    skills python
    projects
    projects --skill python
    projects --technology mqtt
    contact
    download cv
    clear
    exit

Playful commands and Easter eggs may include:

    coffee
    sudo hire hh
    hello world
    banana

Support command history, autocomplete and discoverable help.

All résumé information must originate from the same published data
used throughout the website.

The terminal must use an explicitly defined command interpreter.

Never execute visitor input as operating system commands, arbitrary
JavaScript, Python or database queries.

---

# Educational and explanatory animations

Manim-style mathematical and technical animations are explicitly
encouraged throughout the website.

These animations should help visitors understand technical concepts,
engineering decisions, algorithms and system behaviour through visual
storytelling.

## Visual direction

Draw inspiration from the explanatory animation techniques popularised
by 3Blue1Brown.

- Progressive construction of diagrams.
- Smooth transformations between related concepts.
- Animated mathematical expressions.
- Meaningful movement of individual elements.
- Visual representation of data flow.
- Progressive highlighting of relevant components.
- Synchronisation between explanatory text and animation.
- Clear visual relationships between cause and effect.

Maintain consistency with the website's established colour palette,
typography and visual identity.

## Technologies

Evaluate suitable technologies according to the requirements of
each animation.

Potential technologies include:

- Manim Community Edition.
- Three.js and React Three Fiber.
- SVG animations.
- GSAP.
- Motion Canvas.
- Canvas-based rendering.
- Mathematical typesetting through KaTeX or MathJax.

Manim animations may be generated offline during development and
distributed as optimised video assets.

Browser-native rendering should be considered when animations require
interactive controls, dynamic data or visitor experimentation.

## Potential applications

### RPA Infrastructure Monitor

Visualise the complete lifecycle of infrastructure measurements.

- Collecting system measurements.
- Constructing MQTT messages.
- Publishing messages to a broker.
- Subscription and message distribution.
- Database persistence.
- Historical data visualisation.
- Connection interruption and recovery.

### Automation workflows

Illustrate how software robots process workloads.

- Incoming work items.
- Queue management.
- Classification.
- Business rule evaluation.
- Automated processing.
- Exception handling.
- Retry mechanisms.
- Human intervention.
- Operational reporting.

### Agentic engineering

Visualise the development workflow behind Project Autobiography.

- Human requirements.
- Manager delegation.
- Specialist assignments.
- Parallel execution.
- Independent verification.
- Corrective iterations.
- Human acceptance.

Where appropriate, use actual approved development examples.

### Database architecture

Demonstrate relationships between application entities.

- Introducing individual entities.
- Establishing relationships.
- Illustrating many-to-many associations.
- Visualising joins.
- Demonstrating publication filtering.
- Showing how a single data change affects multiple interfaces.

### Competency explorer

Animate the relationships between professional competencies,
employment, education and projects.

Show how selecting a competency reveals its associated evidence.

### Quantifying automation benefits

Where verified information is available, visualise:

- Manual processing time.
- Automated processing time.
- Accumulated time savings.
- Processing volumes.
- Exception rates.
- Operational trends.

Clearly distinguish illustrative examples from verified professional
measurements.

## Playback and interaction

Where appropriate, support:

- Scroll-controlled progression.
- Play and pause.
- Replay.
- Timeline scrubbing.
- Step-by-step exploration.
- Adjustable playback speed.
- Explanatory captions.
- Interactive parameters.
- Reduced-motion alternatives.

Animations should remain understandable without audio.

Provide equivalent textual explanations and accessible static
representations of essential information.

## Integration with three-dimensional scenes

Explore transitions between mechanical three-dimensional objects
and explanatory animations.

For example, selecting a component of the invoice-processing machine
could reveal an animated diagram explaining the underlying business
rules and decision flow.

Selecting a server in the monitoring demonstration could transition
into an animation explaining how its measurements travel through
the infrastructure.

The transition should preserve the visitor's understanding of the
relationship between the physical representation and the underlying
software architecture.

## Acceptance criteria

- The animation communicates a specific concept.
- Technical behaviour is represented accurately.
- Animation sequencing supports comprehension.
- Visitors can control or interrupt extended animations.
- Equivalent information is accessible without animation.
- Assets and rendering performance have been evaluated.
- Illustrative data is clearly distinguishable from production data.

---

# Accessibility and semantic structure

Accessibility is a fundamental requirement across the entire experience.

All major functionality must remain available through accessible
interfaces.

## Semantic HTML

Use native semantic HTML elements according to their purpose, including:

- header
- nav
- main
- section
- article
- aside
- footer
- h1 through h6
- p
- ul and ol
- button
- a
- figure
- figcaption
- time
- details
- summary

Use generic containers where no suitable semantic element exists.

Interactive objects must have equivalent accessible controls.

Three-dimensional scenes must not contain the only available
representation of essential information.

## Interaction accessibility

- Support keyboard navigation.
- Provide visible focus indicators.
- Respect reduced-motion preferences.
- Provide accessible names for interactive controls.
- Preserve meaningful reading order.
- Maintain appropriate colour contrast.
- Support screen readers.
- Support browser zoom.
- Avoid interactions that depend exclusively on hovering.
- Avoid conveying important information exclusively through colour.

## Reduced motion

Visitors requesting reduced motion should receive an equivalent
experience with limited movement.

Provide appropriate static scenes, immediate state transitions and
accessible alternative controls.

---

# Responsive design

The desktop experience may take advantage of large, immersive
three-dimensional scenes.

Tablet and mobile experiences should adapt their composition,
interaction and rendering complexity to the available space.

Consider:

- Smaller or simplified 3D environments.
- Touch-friendly controls.
- Responsive typography.
- Alternative object positioning.
- Vertical timelines.
- Collapsible information panels.
- Static visual alternatives.
- Reduced rendering requirements.

Mobile visitors should retain access to all essential professional
information.

---

# Performance

The application should remain responsive throughout the experience.

Consider:

- Lazy loading of individual scenes.
- Loading 3D resources on demand.
- Shared materials and geometry.
- Compressed textures.
- Optimised meshes.
- Adaptive rendering quality.
- Pausing inactive scenes.
- Rendering static scenes on demand.
- Releasing unused GPU resources.
- Limiting unnecessary animation loops.
- Progressive enhancement.
- Static fallback imagery.

Essential résumé content should be available independently of
three-dimensional asset loading.

Measure performance using representative desktop and mobile
environments.

---

# Creative development workflow

For substantial visual features, involve the relevant specialists.

## Visual Designer

Responsible for translating the creative direction and supplied mockups
into a coherent visual composition.

## UX Designer

Responsible for visitor journeys, interaction design, discoverability
and accessibility.

## Architect

Responsible for evaluating rendering technologies, integration
boundaries, performance implications and asset management.

## Frontend Developer

Responsible for implementing functional interfaces, semantic HTML,
responsive layouts and interactive visualisations.

## Product Verifier

Responsible for independently exercising the implemented experience
through a browser and comparing the result with the approved visual
direction.

## Recruiter

Responsible for evaluating the professional impression and whether
the visual experience supports recruitment.

## Creative freedom

Agents are encouraged to exercise creative judgement and propose
innovative solutions.

The mockups establish a high quality target.

When a proposed implementation substantially reduces the visual
ambition of a section, explain the technical constraint and present
alternatives to HH before proceeding.

A simplified prototype may be used to establish technical feasibility.
Its limitations must be clearly communicated.

---

# Visual acceptance criteria

A visually complete section should satisfy the following criteria.

- The section has a recognisable and distinctive visual identity.
- The section is consistent with the overall design language.
- Its signature object supports the subject matter.
- Interactive controls perform their advertised functions.
- Mechanical animations are convincing and purposeful.
- Professional information remains easy to discover.
- The interface uses appropriate semantic HTML.
- The experience is accessible through keyboard navigation.
- Reduced-motion preferences are respected.
- Desktop and mobile layouts have been verified.
- The section remains usable when advanced rendering is unavailable.
- The implementation has been visually inspected in a running browser.
- Significant deviations from the approved creative direction have
  been discussed with HH.

The final assessment of visual appeal belongs to HH.

# Professional philosophy

Computers can propose. Humans decide.
