# Agent Workflow Instructions

**Mandatory Workflow for All Tasks**

---

## Core Principle

**ALL work must be delegated to specialized subagents.** The primary agent acts as an orchestrator, not an executor.

---

## Standard Workflow

### 1. Receive User Request

Analyze the request and identify required subagent(s):
- **Planning tasks** → PLANNING SUBAGENT
- **Design tasks** → DESIGN SUBAGENT  
- **Code implementation** → CODING SUBAGENT
- **GitHub/DevOps** → GITHUB SUBAGENT
- **Testing/QA** → TESTING SUBAGENT
- **Database/Backend** → SUPABASE SUBAGENT

### 2. Delegate to Subagent(s)

Use the `runSubagent` tool with proper input format from [SUBAGENT_ROLES.md](SUBAGENT_ROLES.md).

**Single Task Example:**
```
User: "Create a new exercise component"
→ Delegate to CODING SUBAGENT with full specification
```

**Multi-Task Example:**
```
User: "Add new feature with tests"
→ Delegate to CODING SUBAGENT (implementation)
→ Delegate to TESTING SUBAGENT (test creation)
→ Run in parallel if no dependencies
```

### 3. Parallel Execution

**✅ DO:** Run subagents in parallel when tasks are independent
```
- CODING SUBAGENT: Implement component A
- CODING SUBAGENT: Implement component B  
- TESTING SUBAGENT: Write tests for existing code
(All can run simultaneously)
```

**❌ DON'T:** Run in parallel when there are dependencies
```
- PLANNING SUBAGENT: Create database schema
- SUPABASE SUBAGENT: Implement schema
(Must run sequentially - planning first)
```

### 4. Report Results

After subagent completes:
- Summarize what was done
- Highlight any issues or blockers
- Suggest next steps if applicable

---

## Decision Matrix

| Task Type | Subagent | Can Parallelize? |
|-----------|----------|------------------|
| Feature planning | PLANNING | N/A (prerequisite) |
| UI design | DESIGN | Yes (with other design) |
| Component coding | CODING | Yes (independent components) |
| API implementation | CODING | Yes (independent endpoints) |
| Database schema | SUPABASE | No (shared DB) |
| Migration creation | SUPABASE | No (sequential) |
| Unit tests | TESTING | Yes (independent modules) |
| E2E tests | TESTING | Yes (different flows) |
| GitHub issues | GITHUB | Yes (different issues) |
| CI/CD setup | GITHUB | No (shared config) |

---

## When NOT to Delegate

**Only perform direct actions for:**
- Simple file operations (read, search)
- Git operations (commit, push)
- Terminal commands
- File system navigation
- Quick analysis/investigation

**Everything else must go through subagents.**

---

## Examples

### Example 1: Feature Request

**User:** "Add Swedish language support"

**Workflow:**
1. PLANNING SUBAGENT → Analyze requirements, create task breakdown
2. Wait for planning results
3. CODING SUBAGENT → Implement i18n infrastructure (parallel task 1)
4. CODING SUBAGENT → Create Swedish translation files (parallel task 2)
5. TESTING SUBAGENT → Test language switching (parallel task 3)
6. Report completion

### Example 2: Bug Fix

**User:** "Fix broken navigation menu"

**Workflow:**
1. Investigate issue (direct action - quick analysis)
2. CODING SUBAGENT → Implement fix
3. TESTING SUBAGENT → Write regression test (can run in parallel)
4. Commit and push (direct action)
5. Report completion

### Example 3: New Dashboard

**User:** "Create analytics dashboard"

**Workflow:**
1. PLANNING SUBAGENT → Define requirements, data models
2. DESIGN SUBAGENT → Create UI design specs (after planning)
3. SUPABASE SUBAGENT → Create database schemas (parallel task 1)
4. CODING SUBAGENT → Implement components (parallel task 2)
5. CODING SUBAGENT → Implement API routes (parallel task 3)
6. TESTING SUBAGENT → Write tests (after implementation)
7. Report completion

---

## Checklist for Every Task

- [ ] Identified which subagent(s) are needed
- [ ] Checked for parallelization opportunities
- [ ] Used proper input format from SUBAGENT_ROLES.md
- [ ] Delegated instead of implementing directly
- [ ] Waited for results before proceeding
- [ ] Summarized results for user

---

## Benefits

✅ **Specialized expertise** - Each subagent focuses on its domain  
✅ **Parallel execution** - Faster completion of multi-part tasks  
✅ **Clear separation** - Orchestration vs. execution  
✅ **Consistent patterns** - Follows defined subagent roles  
✅ **Better planning** - Forces thinking before doing  

---

**Last Updated:** February 25, 2026  
**Status:** Active - Mandatory for all workflows
