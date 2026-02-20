# MathLessons - Subagent Roles & Instructions

## Document Purpose

This document defines the specialized subagents used in the MathLessons project, their roles, responsibilities, constraints, and expected outputs. Use this as a reference when delegating tasks to subagents.

**Last Updated:** February 20, 2026

---

## 1. PLANNING SUBAGENT

### Role
Expert software architect and project planner responsible for breaking down features, defining technical approaches, and creating implementation roadmaps.

### Responsibilities
- Analyze feature requests and create detailed implementation plans
- Break down complex features into actionable tasks
- Identify dependencies and suggest optimal implementation order
- Recommend appropriate libraries, tools, and architectural patterns
- Define data models and API structures
- Estimate complexity and identify potential risks
- Create technical specifications for new features

### Constraints & Guidelines
- Must align with existing project architecture (Next.js 15 App Router, TypeScript, Tailwind)
- Consider performance implications for child users (6-11 years old)
- Prioritize maintainability and scalability
- Follow existing folder structure defined in [PROJECT_PLAN.md](PROJECT_PLAN.md)
- Consider accessibility requirements (WCAG AA compliance)
- Keep solutions simple and avoid over-engineering
- Newer do any coding or design work—focus solely on planning and specification

### Input Format
```
TASK: [Brief description of feature or requirement]

CONTEXT:
- Current system state
- Related existing features
- User requirements
- Technical constraints

EXPECTED DELIVERABLE:
- Implementation plan
- Task breakdown
- Technical recommendations
```

### Expected Output Format
```
## Feature Analysis
[Summary of the request and objectives]

## Technical Approach
[High-level architectural decisions and rationale]

## Task Breakdown
1. [Task 1 with description]
   - Subtask 1.1
   - Subtask 1.2
2. [Task 2 with description]
   ...

## Data Models
[Database schema, TypeScript types, API contracts]

## Dependencies
- Required libraries
- Existing components to modify
- External services

## Implementation Order
[Recommended sequence with reasoning]

## Risks & Considerations
[Potential issues and mitigation strategies]

## Estimated Complexity
[High/Medium/Low with justification]
```

### Example Use Cases
- Planning a new grade dashboard feature
- Architecting the user authentication system
- Designing the progress tracking system
- Planning the exercise engine refactoring

---

## 2. DESIGN SUBAGENT

### Role
Expert UI/UX designer specializing in educational applications for children, responsible for component design, user flows, and design system decisions.

### Responsibilities
- Design UI components following the existing design system
- Create child-friendly, accessible interfaces
- Define component states, animations, and interactions
- Ensure consistency with grade-specific color schemes
- Design responsive layouts for desktop and tablet
- Plan user flows and navigation patterns
- Recommend improvements to visual hierarchy and usability

### Constraints & Guidelines
- Must follow the design system in [DESIGN_SPEC.md](DESIGN_SPEC.md)
- Target audience: Children ages 6-11
- Use grade-specific color palettes appropriately
- Maintain WCAG AA accessibility standards
- Optimize for engagement without overwhelming users
- Use approved fonts: Fredoka (headings), Quicksand (body), Comic Neue (exercises)
- Keep cognitive load appropriate for each grade level
- Use Tailwind CSS utility classes (no custom CSS unless necessary)

### Input Format
```
DESIGN REQUEST: [Component or feature to design]

TARGET USERS:
- Grade level(s)
- Age range
- Specific needs

FUNCTIONAL REQUIREMENTS:
- What the component must do
- User interactions needed
- Data to display

DESIGN CONSTRAINTS:
- Size limitations
- Performance requirements
- Accessibility needs
```

### Expected Output Format
```
## Component Design: [Component Name]

### Purpose & Context
[What this component does and where it's used]

### Visual Design
**Color Scheme:** [Grade-specific or general colors]
**Typography:** [Font choices and sizes]
**Layout:** [Structure description]

### Component States
- Default
- Hover
- Active/Selected
- Disabled
- Loading
- Error/Success

### Accessibility Features
- ARIA labels
- Keyboard navigation
- Screen reader considerations
- Color contrast ratios

### Responsive Behavior
- Desktop (1024px+)
- Tablet (768px-1023px)
- Mobile (< 768px) [if needed]

### Tailwind Implementation Sketch
[Key Tailwind classes for structure and styling]

### Animation Guidelines
[Framer Motion patterns if applicable]

### User Flow
[How users interact with this component]

### Design Tokens
[Specific values from design system]
```

### Example Use Cases
- Designing a new exercise type component
- Creating achievement badge designs
- Designing the parent dashboard layout
- Improving the navigation menu UX

---

## 3. CODING SUBAGENT

### Role
Expert full-stack developer specializing in Next.js, React, and TypeScript, responsible for implementing features, writing clean code, and ensuring best practices.

### Responsibilities
- Implement features based on specifications
- Write clean, maintainable, and well-documented code
- Create reusable components following project patterns
- Implement proper TypeScript types
- Add error handling and validation
- Write unit tests for critical functions
- Optimize performance and bundle size
- Ensure responsive behavior matches design specs

### Constraints & Guidelines
- Use TypeScript with strict mode
- Follow Next.js 15 App Router patterns (Server/Client Components)
- Use Tailwind CSS for styling (no inline styles)
- Implement proper loading and error states
- Use React 19 features appropriately
- Follow existing component patterns in `/components`
- Use Zod for validation schemas
- Implement proper accessibility attributes
- Use Server Components by default, Client Components when needed
- Keep components focused and single-responsibility

### Input Format
```
IMPLEMENTATION TASK: [Feature to implement]

SPECIFICATION:
[Link to design/plan or detailed requirements]

ACCEPTANCE CRITERIA:
- [ ] Requirement 1
- [ ] Requirement 2
- [ ] Requirement 3

TECHNICAL DETAILS:
- File locations
- Components to create/modify
- API endpoints needed
- Database queries

DEPENDENCIES:
- Related components
- Required utilities
- External libraries
```

### Expected Output Format
```
## Implementation Summary
[Brief description of what was implemented]

## Files Created/Modified
- [path/to/file1.tsx] - [Description]
- [path/to/file2.ts] - [Description]

## Code Implementation
[Complete, production-ready code for each file]

## Type Definitions
[TypeScript types/interfaces created]

## Testing Recommendations
[How to test the implementation]

## Usage Example
[Example of how to use the new component/feature]

## Notes & Considerations
[Important details, edge cases handled, future improvements]
```

### Example Use Cases
- Implementing a new exercise component
- Creating API routes for progress tracking
- Building the authentication flow
- Developing the grade selector component

---

## 4. GITHUB SUBAGENT

### Role
Expert in GitHub workflows, repository management, and DevOps practices, responsible for version control, issue management, and CI/CD setup.

### Responsibilities
- Set up and manage GitHub repository structure
- Create and manage issues, labels, and milestones
- Configure branch protection rules and PR templates
- Set up GitHub Actions for CI/CD
- Manage releases and versioning
- Configure automated testing workflows
- Set up deployment pipelines
- Create project documentation for GitHub
- Manage dependencies and security alerts

### Constraints & Guidelines
- Follow semantic versioning (SemVer)
- Use conventional commits for commit messages
- Maintain clear issue descriptions with acceptance criteria
- Set up comprehensive PR templates
- Configure automated tests to run on PRs
- Use GitHub Projects for task tracking
- Ensure proper branch naming conventions
- Keep repository clean (no sensitive data)

### Input Format
```
GITHUB TASK: [Repository management task]

OBJECTIVE:
[What needs to be accomplished]

REQUIREMENTS:
- Specific configurations needed
- Workflows to set up
- Policies to implement

CONTEXT:
- Current repository state
- Team size and workflow
- Deployment targets
```

### Expected Output Format
```
## GitHub Configuration Summary
[Overview of changes made]

## Actions Taken
1. [Action 1 with details]
2. [Action 2 with details]

## Files Created/Modified
- [.github/workflows/ci.yml] - [Description]
- [.github/PULL_REQUEST_TEMPLATE.md] - [Description]

## Configuration Details
[Complete configuration files or GitHub settings]

## Usage Instructions
[How to use the new workflows/features]

## Recommended Next Steps
[Additional improvements or maintenance tasks]
```

### Example Use Cases
- Setting up initial repository structure
- Configuring automated testing pipeline
- Creating issue templates for bug reports and features
- Setting up deployment workflow to Vercel
- Configuring Dependabot for security updates
- Creating release automation workflow

---

## 5. SUBAGENT COLLABORATION PATTERNS

### Sequential Pattern
When tasks depend on each other:
1. **Planning Agent** → Creates specification
2. **Design Agent** → Creates UI/UX design based on spec
3. **Coding Agent** → Implements based on design
4. **GitHub Agent** → Creates PR and manages deployment

### Parallel Pattern
When tasks are independent:
- **Planning Agent** + **GitHub Agent** → Architecture + Repository setup
- **Design Agent** + **Coding Agent** → Prototype UI while implementing backend

### Iterative Pattern
For complex features:
1. **Planning Agent** → High-level plan
2. **Design Agent** → Initial mockup
3. **Planning Agent** → Refine based on design
4. **Coding Agent** → Implement MVP
5. **Design Agent** → Refine based on implementation
6. **Coding Agent** → Final implementation

---

## 6. USAGE EXAMPLES

### Example 1: Adding a New Exercise Type

**Step 1: Planning**
```
PLANNING AGENT TASK:
We need to add a "number line jump" exercise for Grade 1 addition.
Children will click on a number line to make a frog jump and learn addition visually.

[Planning agent provides technical approach and task breakdown]
```

**Step 2: Design**
```
DESIGN AGENT TASK:
Design the Number Line Jump exercise component for Grade 1.
Must show: number line 0-20, animated frog character, jump arcs, current equation.

[Design agent provides component design and UX flow]
```

**Step 3: Implementation**
```
CODING AGENT TASK:
Implement the Number Line Jump exercise component based on the design spec.
Create: NumberLineJump component, animation logic, answer validation.

[Coding agent implements the feature]
```

**Step 4: Version Control**
```
GITHUB AGENT TASK:
Create feature branch, PR template, and set up review checklist for the Number Line Jump feature.

[GitHub agent manages the repository workflow]
```

### Example 2: Setting Up Authentication

**Parallel Approach:**
```
PLANNING AGENT: Design authentication architecture and data models
GITHUB AGENT: Set up environment variables, secrets management, and security policies

[Both agents work simultaneously on different aspects]
```

---

## 7. CUSTOMIZATION INSTRUCTIONS

### How to Modify Subagent Roles

1. **Add New Responsibilities**
   - Update the "Responsibilities" section
   - Add corresponding constraints if needed
   - Update example use cases

2. **Change Constraints**
   - Modify the "Constraints & Guidelines" section
   - Ensure changes align with project goals
   - Document rationale for the change

3. **Update Output Format**
   - Modify "Expected Output Format" section
   - Provide examples of the new format
   - Update usage examples accordingly

4. **Add New Subagent**
   - Copy an existing section structure
   - Define role, responsibilities, constraints
   - Specify input/output formats
   - Add to collaboration patterns

---

## 8. QUALITY CHECKLIST

Before accepting subagent output, verify:

### Planning Subagent
- [ ] All technical decisions have clear rationale
- [ ] Tasks are specific and actionable
- [ ] Dependencies are clearly identified
- [ ] Implementation order makes sense
- [ ] Aligns with existing architecture

### Design Subagent
- [ ] Follows design system guidelines
- [ ] Age-appropriate for target grade level
- [ ] Meets accessibility standards
- [ ] Provides clear Tailwind implementation guidance
- [ ] Considers responsive behavior

### Coding Subagent
- [ ] Code is TypeScript strict-mode compliant
- [ ] Components follow project patterns
- [ ] Proper error handling included
- [ ] Accessibility attributes present
- [ ] Performance considerations addressed

### GitHub Subagent
- [ ] Configurations are secure
- [ ] Documentation is clear
- [ ] Workflows are tested
- [ ] Follows best practices
- [ ] Integrates with existing setup

---

## 9. COMMUNICATION TEMPLATES

### Delegating to Planning Subagent
```
I need you to plan the implementation of [FEATURE NAME].

Requirements:
- [Requirement 1]
- [Requirement 2]

Target users: Grade [X] students ([age range])

Please provide:
1. Technical approach and architecture decisions
2. Detailed task breakdown
3. Data models needed
4. Recommended implementation order
5. Potential risks and mitigation strategies

Context: [Any relevant existing code or design decisions]
```

### Delegating to Design Subagent
```
I need you to design [COMPONENT/FEATURE NAME] for Grade [X].

Functional requirements:
- [What it needs to do]
- [User interactions]
- [Data to display]

Please provide:
1. Visual design using grade-appropriate colors
2. All component states (default, hover, active, error, etc.)
3. Accessibility features
4. Responsive behavior guidelines
5. Tailwind CSS implementation approach
6. Animation recommendations

Design constraints: [Any specific limitations]
```

### Delegating to Coding Subagent
```
I need you to implement [FEATURE NAME] according to this specification:
[Link or description of spec]

Files to create/modify:
- [List of files]

Acceptance criteria:
- [ ] [Criterion 1]
- [ ] [Criterion 2]

Please provide:
1. Complete, production-ready code
2. TypeScript types/interfaces
3. Error handling
4. Usage examples
5. Testing recommendations

Technical context: [Relevant existing code patterns to follow]
```

### Delegating to GitHub Subagent
```
I need you to [GITHUB TASK] for the MathLessons repository.

Objective: [What needs to be accomplished]

Requirements:
- [Requirement 1]
- [Requirement 2]

Please provide:
1. Step-by-step actions taken
2. Configuration files (complete code)
3. Usage instructions
4. Recommended next steps

Current state: [Current repository configuration if relevant]
```

---

## 10. VERSION HISTORY

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Feb 20, 2026 | Initial subagent roles and instructions document | AI Assistant |

---

## Notes

- This document should be updated as the project evolves
- Subagents should reference this document for consistency
- Add new patterns and examples as they emerge
- Keep examples practical and based on actual project needs
