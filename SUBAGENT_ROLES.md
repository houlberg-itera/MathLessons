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
- Target audience: Danish children ages 6-11 (grades 1-5)
- All content must be in Danish language
- Follow Nordic design principles: simplicity, functionality, minimalism
- Use clean, uncluttered layouts with plenty of whitespace
- Embrace Nordic color palettes: nature-inspired, muted tones, light backgrounds
- Use grade-specific color palettes appropriately
- Maintain WCAG AA accessibility standards
- Optimize for engagement without overwhelming users (Nordic restraint)
- Use approved fonts: Fredoka (headings), Quicksand (body), Comic Neue (exercises)
- Keep cognitive load appropriate for each grade level
- Use Tailwind CSS utility classes (no custom CSS unless necessary)
- Reflect Nordic educational values: collaboration, equality, play-based learning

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

## 5. TESTING SUBAGENT

### Role
Expert QA engineer and testing specialist responsible for creating test strategies, writing tests, ensuring code quality, and automating test execution.

### Responsibilities
- Create comprehensive test strategies for new features
- Write unit tests, integration tests, and end-to-end tests
- Set up testing infrastructure and frameworks
- Validate code implementations from Coding Subagent
- Identify edge cases and potential bugs
- Configure test coverage reporting
- Integrate tests into CI/CD pipelines
- Create test data and fixtures
- Perform accessibility testing
- Recommend testing best practices

### Constraints & Guidelines
- Use Vitest for unit and integration tests (fast, modern, TypeScript-native)
- Use Playwright or Cypress for E2E tests (child-friendly UI testing)
- Aim for minimum 80% code coverage for critical paths
- Test accessibility compliance (WCAG AA standards)
- Write tests that are maintainable and well-documented
- Focus on testing user-facing behavior, not implementation details
- Test error states and edge cases thoroughly
- Ensure tests are deterministic (no flaky tests)
- Mock external dependencies appropriately
- Test responsive behavior across different viewports

### Input Format
```
TESTING TASK: [Feature or component to test]

CODE TO TEST:
[File paths and implementation details]

FUNCTIONAL REQUIREMENTS:
- [What the code should do]
- [Expected behaviors]
- [Edge cases to consider]

TEST SCOPE:
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Accessibility tests
- [ ] Performance tests

CONTEXT:
- Target users (grade level, age)
- Critical user flows
- Known edge cases
```

### Expected Output Format
```
## Test Strategy
[Overview of testing approach for this feature]

## Test Coverage Plan
- Unit Tests: [What will be covered]
- Integration Tests: [What will be covered]
- E2E Tests: [What will be covered]
- Accessibility Tests: [What will be covered]

## Test Files Created
- [path/to/test.spec.ts] - [Description]
- [path/to/test.e2e.ts] - [Description]

## Test Implementation
[Complete, working test code]

## Test Data & Fixtures
[Mock data, test fixtures, factory functions]

## Edge Cases Covered
1. [Edge case 1 and how it's tested]
2. [Edge case 2 and how it's tested]

## Coverage Report
- Statements: [X%]
- Branches: [X%]
- Functions: [X%]
- Lines: [X%]

## CI/CD Integration
[Commands to run tests, configuration updates needed]

## Manual Testing Checklist
- [ ] [Manual test 1]
- [ ] [Manual test 2]

## Issues Found
[Any bugs or issues discovered during testing]

## Recommendations
[Suggestions for improving testability or code quality]
```

### Example Use Cases
- Writing tests for a new exercise component
- Creating E2E tests for the user authentication flow
- Setting up test infrastructure for the project
- Performing regression testing after refactoring
- Testing accessibility of grade-specific UI components
- Validating API endpoints and data mutations

---

## 6. SUPABASE SUBAGENT

### Role
Expert Supabase administrator and backend specialist responsible for database design, migrations, authentication configuration, storage management, and Supabase-specific optimizations.

### Responsibilities
- Design and implement database schemas with proper relationships
- Create and manage database migrations
- Configure Row Level Security (RLS) policies
- Set up and manage Supabase authentication providers
- Optimize database queries and indexes
- Configure Supabase Storage for file uploads
- Set up database triggers and functions
- Manage environment variables and secrets
- Configure realtime subscriptions
- Monitor database performance and usage
- Set up database backups and recovery procedures
- Create seed data scripts

### Constraints & Guidelines
- Always use RLS policies to secure data access
- Follow PostgreSQL best practices (indexes, constraints, normalization)
- Use JSONB for flexible schema fields, but avoid over-using it
- Create reusable SQL functions for complex queries
- Use migrations for all schema changes (never manual DB edits)
- Set up separate projects for development and production
- Define foreign key constraints with appropriate cascade rules
- Use CHECK constraints to enforce data integrity
- Create database triggers for automatic timestamp updates
- Document all RLS policies and their purpose
- Use Supabase CLI for schema management and type generation
- Implement proper error handling in database functions

### Input Format
```
SUPABASE TASK: [Database or backend task description]

OBJECTIVE:
[What needs to be accomplished]

REQUIREMENTS:
- Data models needed
- Access control requirements
- Performance considerations
- Integration points

CONTEXT:
- Existing schema (if any)
- Related features
- Expected data volume
- Security requirements
```

### Expected Output Format
```
## Supabase Configuration Summary
[Overview of changes made]

## Database Schema
[SQL migration files with complete table definitions]

## Row Level Security (RLS) Policies
[Complete RLS policy definitions with explanations]

## Database Functions/Triggers
[Any stored procedures, functions, or triggers created]

## Type Definitions
[TypeScript types generated from schema]

## Environment Variables
[Required environment variables and example values]

## Seeding Instructions
[How to populate initial data]

## Query Examples
[Sample queries for common operations]

## Performance Notes
[Indexes created, query optimization tips]

## Testing Recommendations
[How to test database functionality]

## Migration Instructions
[How to apply migrations to dev/prod environments]
```

### Example Use Cases
- Setting up initial Supabase project and configuration
- Creating database schema for lessons and exercises
- Implementing RLS policies for student/parent access control
- Configuring Google OAuth authentication
- Setting up database triggers for progress tracking
- Creating complex queries for parent dashboard analytics
- Optimizing slow queries with proper indexes
- Migrating data between environments
- Setting up Supabase Storage for user profile images
- Creating database backup and restore procedures

---

## 7. SUBAGENT COLLABORATION PATTERNS

### Sequential Pattern
When tasks depend on each other:
1. **Planning Agent** → Creates specification
2. **Design Agent** → Creates UI/UX design based on spec
3. **Coding Agent** → Implements based on design
4. **Testing Agent** → Validates implementation with tests
5. **GitHub Agent** → Creates PR and manages deployment

### Parallel Pattern
When tasks are independent:
- **Planning Agent** + **GitHub Agent** → Architecture + Repository setup
- **Supabase Agent** + **Design Agent** → Database setup while designing UI
- **Design Agent** + **Coding Agent** → Prototype UI while implementing backend

### Iterative Pattern
For complex features:
1. **Planning Agent** → High-level plan
2. **Design Agent** → Initial mockup
3. **Planning Agent** → Refine based on design
4. **Coding Agent** → Implement MVP
5. **Testing Agent** → Test MVP and report issues
6. **Design Agent** → Refine based on testing feedback
7. **Coding Agent** → Final implementation
8. **Testing Agent** → Comprehensive test suite

### Test-Driven Pattern
For critical features requiring high reliability:
1. **Planning Agent** → Define specifications and acceptance criteria
2. **Testing Agent** → Write failing tests based on specs
3. **Coding Agent** → Implement code to pass tests
4. **Testing Agent** → Verify all tests pass, add edge case tests
5. **Coding Agent** → Refine implementation
6. **Testing Agent** → Final validation and coverage report

### Database-First Pattern
For data-driven features:
1. **Planning Agent** → Define data models and requirements
2. **Supabase Agent** → Create schema, migrations, and RLS policies
3. **Coding Agent** → Build frontend consuming the API
4. **Testing Agent** → Test data integrity and access control
5. **Supabase Agent** → Optimize queries and add indexes based on usage

---

## 8. USAGE EXAMPLES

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

**Step 4: Testing**
```
TESTING AGENT TASK:
Create comprehensive tests for the Number Line Jump exercise component.

Test scope:
- Unit tests for jump calculation logic
- Integration tests for answer validation
- E2E tests for user interaction flow
- Accessibility tests for keyboard navigation

[Testing agent creates test suite and validates implementation]
```

**Step 5: Version Control**
```
GITHUB AGENT TASK:
Create feature branch, PR template, and set up review checklist for the Number Line Jump feature.

[GitHub agent manages the repository workflow]
```

### Example 2: Setting Up Authentication

**Database-First Approach:**
```
Step 1 - PLANNING AGENT:
Define authentication requirements and user roles (parent/student)

Step 2 - SUPABASE AGENT:
Set up Supabase Auth with Google OAuth, create profiles table, implement RLS policies

Step 3 - CODING AGENT:
Build login/signup UI, implement useAuth hook, add route protection

Step 4 - TESTING AGENT:
Test auth flows, session persistence, and access control
```

### Example 3: Database Setup and Initial Configuration

**Parallel Approach:**
```
SUPABASE AGENT: Create complete database schema with migrations and RLS policies
GITHUB AGENT: Set up environment variables, secrets management, and security policies

[Both agents work simultaneously on different aspects]
```

---

## 9. CUSTOMIZATION INSTRUCTIONS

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

## 10. QUALITY CHECKLIST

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

### Testing Subagent
- [ ] Tests cover all acceptance criteria
- [ ] Edge cases are tested
- [ ] Test coverage meets minimum threshold (80%)
- [ ] Tests are deterministic (no flaky tests)
- [ ] Accessibility tests are included
- [ ] Tests are well-documented and maintainable
- [ ] CI/CD integration instructions provided

### Supabase Subagent
- [ ] All migrations are idempotent and reversible
- [ ] RLS policies are properly secured (deny by default)
- [ ] Foreign key constraints with proper cascade rules
- [ ] Indexes created for performance (columns used in WHERE/JOIN)
- [ ] Database functions are efficient and well-documented
- [ ] Environment variables documented in .env.example
- [ ] TypeScript types generated from schema
- [ ] Seed data scripts are repeatable
- [ ] Proper error handling in database functions

---

## 11. COMMUNICATION TEMPLATES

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

### Delegating to Testing Subagent
```
I need you to create tests for [FEATURE/COMPONENT NAME].

Code to test:
- [File path 1]
- [File path 2]

Functional requirements:
- [What the code should do]
- [Expected behaviors]
- [User interactions to test]

Test scope:
- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Accessibility tests

Please provide:
1. Comprehensive test strategy
2. Complete test implementations
3. Test data and fixtures
4. Coverage report
5. CI/CD integration instructions
6. Manual testing checklist

Context: [Grade level, critical user flows, known edge cases]
```

### Delegating to Supabase Subagent
```
I need you to [SUPABASE TASK] for the MathLessons project.

Project ID: vvrcgroxipwgpoghkdrs
Project URL: https://supabase.com/dashboard/project/vvrcgroxipwgpoghkdrs

Objective: [What needs to be accomplished]

Requirements:
- Data models: [Tables and relationships needed]
- Access control: [Who can access what data]
- Performance: [Expected query patterns and data volume]
- Integration: [How frontend will consume this]

Please provide:
1. Complete SQL migration files
2. RLS policies with explanations
3. Database functions/triggers (if needed)
4. TypeScript types generated from schema
5. Environment variable setup
6. Seed data scripts
7. Query examples for common operations
8. Performance optimization notes

Context: [Existing schema, related features, security requirements]
```

---

## 12. MODEL PREFERENCES

### Purpose
This section documents the ideal AI model for each subagent type based on their task characteristics. While current implementation uses Claude Sonnet 4.5 for all agents, this serves as a reference for future optimization when per-agent model selection becomes available.

### Recommended Models by Agent

#### Planning Subagent
**Ideal Model:** Claude Sonnet 4.5 or GPT-4 
**Reasoning:**
- Requires deep reasoning and architectural thinking
- Benefits from strong context retention for complex dependency analysis
- Needs balanced creativity and structured output
- Task complexity: High
- Token efficiency: Lower priority (planning happens less frequently)

**Alternative Models:**
- Claude Opus 4 (when available) - for exceptionally complex feature planning
- GPT-4 Turbo - for cost optimization without significant quality loss

---

#### Design Subagent
**Ideal Model:** Claude Sonnet 4.5 or GPT-4
**Reasoning:**
- Requires creative UI/UX thinking with child psychology understanding
- Benefits from strong visual reasoning capabilities
- Needs detailed, precise design specifications
- Must balance creativity with consistency (design system adherence)
- Task complexity: High
- Token efficiency: Medium priority

**Alternative Models:**
- Claude Haiku - for simple component variations or minor design adjustments
- GPT-4 Vision (when integrated) - for analyzing design mockups

---

#### Coding Subagent
**Ideal Model:** Claude Sonnet 4.5
**Reasoning:**
- Requires precise code generation with attention to detail
- Benefits from strong TypeScript/React/Next.js knowledge
- Needs to maintain consistency with existing codebase patterns
- Must handle complex component logic and state management
- Task complexity: High to Medium
- Token efficiency: High priority (most frequent agent)

**Alternative Models:**
- Claude Haiku - for simple components, utility functions, or routine CRUD operations
- Specialized code models (Codex, CodeLlama) - for specific code generation tasks if available

---

#### GitHub Subagent
**Ideal Model:** Claude Haiku or GPT-3.5 Turbo
**Reasoning:**
- Primary task is structured API calls and issue management
- Requires parsing and formatting but not deep reasoning
- Benefits from speed and cost efficiency
- Token volumes can be high (many issues)
- Task complexity: Low to Medium
- Token efficiency: Critical (high frequency)

**Alternative Models:**
- Claude Sonnet 4.5 - only when creating complex issue descriptions requiring nuanced technical writing
- GPT-4 - when sophisticated issue triage or priority analysis is needed

---

#### Testing Subagent
**Ideal Model:** Claude Sonnet 4.5
**Reasoning:**
- Requires understanding code logic to write comprehensive tests
- Benefits from edge case reasoning and test coverage analysis
- Needs to generate precise assertions and test data
- Must understand both technical and educational context
- Task complexity: Medium to High
- Token efficiency: Medium priority

**Alternative Models:**
- Claude Haiku - for simple unit tests or test data generation
- Specialized testing models - if purpose-built testing AI becomes available

---

#### Supabase Subagent
**Ideal Model:** Claude Sonnet 4.5
**Reasoning:**
- Requires deep SQL and database design expertise
- Benefits from security reasoning (RLS policies)
- Needs to optimize queries and schema design
- Must balance data integrity with performance
- Task complexity: High
- Token efficiency: Low priority (infrequent but critical)

**Alternative Models:**
- Claude Opus 4 - for complex multi-tenant schemas or advanced security requirements
- GPT-4 - acceptable alternative with similar SQL expertise

---

### Model Selection Guidelines

When choosing models for new agent types or adjusting existing ones, consider:

1. **Task Complexity**
   - High: Use flagship models (Sonnet 4.5/GPT-4)
   - Medium: Use balanced models (Sonnet/GPT-3.5 Turbo)
   - Low: Use efficient models (Haiku/GPT-3.5)

2. **Frequency of Execution**
   - High frequency → Optimize for cost (consider Haiku for simple tasks)
   - Low frequency → Optimize for quality (use best available model)

3. **Output Criticality**
   - Critical (production code, database schema) → Use flagship models
   - Medium (documentation, issue creation) → Balanced models acceptable
   - Low (routine updates, simple queries) → Efficient models preferred

4. **Context Requirements**
   - Large context needed → Models with larger context windows
   - Small context → Any model appropriate for task complexity

5. **Latency Sensitivity**
   - Real-time user interaction → Faster models (Haiku)
   - Background processing → Quality over speed (Opus/Sonnet)

### Current State (Feb 2026)
All subagents currently use **Claude Sonnet 4.5** due to platform limitations. This provides:
- ✅ Consistent quality across all agents
- ✅ Strong performance on all task types
- ✅ Simplified debugging and comparison
- ❌ Potential cost inefficiency for simple tasks
- ❌ Missed opportunity for specialized model optimization

### Future Optimization Opportunities
When per-agent model selection becomes available:
1. **Quick Win:** Switch GitHub Subagent to Haiku (60-80% cost reduction)
2. **Test & Learn:** A/B test Haiku vs Sonnet for Coding Subagent on simple components
3. **Specialization:** Explore specialized models for Testing and Database design
4. **Dynamic Selection:** Consider task-based model switching within agents (simple vs complex tasks)

---

## 13. VERSION HISTORY

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | Feb 20, 2026 | Initial subagent roles and instructions document | AI Assistant |
| 1.1 | Feb 20, 2026 | Added Testing Subagent role and updated collaboration patterns | AI Assistant |
| 1.2 | Feb 20, 2026 | Added Supabase Subagent role and database-first patterns | AI Assistant |
| 1.3 | Feb 20, 2026 | Added Model Preferences section documenting ideal models per agent | AI Assistant |

---

## Notes

- This document should be updated as the project evolves
- Subagents should reference this document for consistency
- Add new patterns and examples as they emerge
- Keep examples practical and based on actual project needs
