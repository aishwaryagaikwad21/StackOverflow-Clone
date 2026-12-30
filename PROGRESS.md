# Internship Progress and Learning Journal

## 1. Introduction and Background

### 1.1 Internship Details

- Organization: Elevance Skills Technology
- Domain: Full Stack Web Development
- Duration: 3 Months
- Start Date:
- Target Completion Date: 10 March 2027
- Project: Stack Overflow Clone
- Intern Name: Aishwarya Gaikwad

### 1.2 Project Background

Describe the existing training project, its purpose,
architecture and functionality.

### 1.3 Project Scope

Describe the additional features and improvements
required as part of the internship.

### 1.4 Technology Stack

- Frontend: Next.js, React, TypeScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT
- Styling: Tailwind CSS, shadcn/ui
- Version Control: Git, GitHub

---

## 2. Learning Objectives

### 2.1 Technical Objectives

- Develop full-stack engineering capabilities.
- Understand existing software architecture.
- Design secure and maintainable REST APIs.
- Improve database modelling and query design.
- Understand authentication and authorization.
- Learn concurrency and atomic database operations.
- Develop testing and debugging capabilities.
- Understand software security principles.

### 2.2 Professional Objectives

- Improve independent problem-solving.
- Develop technical decision-making skills.
- Practice requirement analysis.
- Improve technical documentation.
- Follow professional Git workflows.
- Improve time and project management.
- Develop responsible AI-assisted learning practices.

---

## 3. Activities and Tasks

### 3.1 Internship Task Tracker

| Task | Description | Status | Completion Date |
|---|---|---|---|
| Task 1 | Community Feed | Pending | |
| Task 2 | Forgot Password | In Progress | |
| Task 3 | TBD | Pending | |
| Task 4 | TBD | Pending | |
| Task 5 | TBD | Pending | |
| Task 6 | TBD | Pending | |

### 3.2 Detailed Task Documentation

#### Task 1: Community Feed

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
- Learning outcomes:
- Evidence:
- Status:

#### Task 2: Forgot Password

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
    - Problem description: Multiple simultaneous OTP requests could potentially bypass resend restrictions if validation and database updates were performed separately.
    - Root cause: A race condition between reading the password reset document and updating it.
    - Investigation: Studied MongoDB atomic operations, conditional filters, unique indexes and aggregation pipeline updates.
    - Selected solution: Conditional findOneAndUpdate() with atomic updates and duplicate-key error handling.
    - Reason: Reduce the possibility of multiple concurrent requests satisfying the same eligibility conditions.
    - Verification required: Execute two simultaneous eligible OTP requests and verify that only one successfully persists a new OTP.
- Learning outcomes: Race conditions, atomicity, database-level constraints, concurrency control and defensive backend engineering.
- Evidence: Relevant source files, Git commit reference and concurrency test results.
- Status:
- Limitations: SMTP submission failure is logged after the database write, which means a failed submission can still consume an issuance and start the resend timer. It means OTP hash is already stored, request counter has already increased, 60-second resend restriction has started and user may not receive the OTP. 
    - Why did I persist the OTP before sending the email?
        - Because sending the email first introduces another problem. The user could receive an OTP that was never successfully stored in the database. Concurrent requests could also send multiple OTPs before database-level restrictions are enforced.
    - Solution: delivery-status tracking or reliable background email dispatch as a future improvement

#### Task 3:

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
- Learning outcomes:
- Evidence:
- Status:

#### Task 4:

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
- Learning outcomes:
- Evidence:
- Status:

#### Task 5:

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
- Learning outcomes:
- Evidence:
- Status:

#### Task 6:

- Objective:
- Requirements:
- Technical approach:
- Subtasks:
- Implementation details:
- Files modified:
- Testing performed:
- Challenges:
- Learning outcomes:
- Evidence:
- Status:



<!-- Repeat the same structure for remaining tasks. -->

### 3.3 Daily Activity Log

#### YYYY-MM-DD

- Task:
- Time spent:
- Planned activities:
- Activities completed:
- Concepts studied:
- Technical decisions:
- Implementation progress:
- Files modified:
- Testing performed:
- Challenges encountered:
- Solutions implemented:
- Learning outcomes:
- Evidence / commit reference:
- AI assistance, if applicable:
- Pending work:
- Next steps:

### 3.4 Weekly Progress Summary

#### Week [Number]: [Start Date - End Date]

- Total hours invested:
- Planned objectives:
- Objectives achieved:
- Features implemented:
- Concepts learned:
- Challenges resolved:
- Pending activities:
- Areas requiring improvement:
- Priorities for next week:

---

## 4. Skills and Competencies

### 4.1 Technical Skills

| Skill | Initial Level | Current Level | Evidence |
|---|---|---|---|
| React | | | |
| Next.js | | | |
| TypeScript | | | |
| Node.js | | | |
| Express.js | | | |
| MongoDB | | | |
| API Design | | | |
| Authentication | | | |
| Software Security | | | |
| Testing | | | |
| Debugging | | | |
| Git and GitHub | | | |

### 4.2 Engineering Concepts Learned

#### Concept: [Concept Name]

- Definition:
- Why it is important:
- Where it was applied:
- Practical understanding gained:
- Supporting evidence:

### 4.3 Professional Competencies

- Problem-solving:
- Analytical thinking:
- Technical decision-making:
- Independent learning:
- Time management:
- Documentation:
- Attention to detail:
- Responsible AI usage:

---

## 5. Feedback and Evidence

### 5.1 Mentor Feedback

| Date | Feedback | Action Taken | Status |
|---|---|---|---|

### 5.2 Self-Assessment

- Strengths demonstrated:
- Areas requiring improvement:
- Knowledge gaps identified:
- Improvement actions:

### 5.3 Code Review Findings

| Date | Module | Finding | Severity | Resolution |
|---|---|---|---|---|

### 5.4 Evidence of Work

| Evidence ID | Date | Description | Reference |
|---|---|---|---|
| E001 | | | |

Evidence may include:

- Git commit references
- Pull requests
- Screenshots
- API testing results
- Automated test results
- Architecture diagrams
- Database schema diagrams
- Deployment links
- Mentor feedback

### 5.5 AI-Assisted Learning Record

| Date | Tool | Purpose | Assistance Received | My Contribution |
|---|---|---|---|---|

Record AI assistance accurately and distinguish
conceptual guidance from generated implementation.

---

## 6. Challenges and Solutions

### Challenge [Number]: [Title]

- Date:
- Related task:
- Problem description:
- Observed symptoms:
- Root cause:
- Investigation process:
- Alternative solutions considered:
- Selected solution:
- Reason for selecting the solution:
- Implementation:
- Verification:
- Learning outcome:
- Preventive measures:
- Supporting evidence:

---

## 7. Outcomes and Impact

### 7.1 Project Outcomes

- Features successfully implemented:
- Existing functionality improved:
- Bugs resolved:
- Security improvements:
- Performance improvements:
- Testing coverage:
- Deployment status:

### 7.2 Learning Outcomes

- Technical knowledge acquired:
- Engineering practices developed:
- Professional competencies improved:
- Independent problem-solving capabilities:

### 7.3 Project Impact

- Impact on user experience:
- Impact on application security:
- Impact on reliability:
- Impact on maintainability:
- Impact on scalability:

### 7.4 Quantitative Metrics

| Metric | Target | Actual | Evidence |
|---|---|---|---|
| Internship tasks completed | 6 | | |
| Subtasks completed | | | |
| APIs implemented | | | |
| Test cases executed | | | |
| Bugs resolved | | | |
| Security issues resolved | | | |
| Hours invested | | | |

---

## 8. Conclusion

### 8.1 Overall Internship Experience

Summarize the internship journey and practical
software engineering experience.

### 8.2 Achievement of Learning Objectives

Evaluate the extent to which the original
learning objectives were achieved.

### 8.3 Personal and Professional Growth

Describe improvements in technical knowledge,
confidence, independence and professional skills.

### 8.4 Future Learning Roadmap

Identify areas requiring further development.

### 8.5 Final Reflection

Summarize the most valuable lessons gained
through the internship.

---

## 9. References and Resources

| Resource | Topic | URL | Date Accessed |
|---|---|---|---|

---

## 10. Final Submission Checklist

- [ ] All six internship tasks completed
- [ ] Functional testing completed
- [ ] Security review completed
- [ ] Code documentation completed
- [ ] Application deployed
- [ ] Public application URL verified
- [ ] GitHub repository updated
- [ ] Evidence collected
- [ ] Internship report prepared
- [ ] Final submission completed
