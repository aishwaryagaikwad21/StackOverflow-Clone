# Internship Progress and Learning Journal

## 1. Introduction and Background

### 1.1 Internship Details

- Organization: Elevance Skills Technology
- Domain: Full Stack Web Development
- Duration: 3 Months
- Start Date: 15 December 2026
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
| Task 2 | Forgot Password | Completed | |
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

- **Objective:**
    - Implement a secure and reliable password recovery mechanism that allows registered users to reset their passwords through email-based OTP verification.

- **Requirements:**
    - Allow users to initiate password recovery using their registered email address.
    - Generate and deliver a 6-digit OTP.
    - Verify the OTP before allowing a password reset.
    - Allow users to create a new password after successful verification.
    - Enforce OTP expiration, resend restrictions and verification attempt limits.
    - Prevent OTP reuse and reset token replay.
    - Mitigate account enumeration.
    - Invalidate previously issued authentication tokens after a successful password reset.
    - Provide appropriate frontend validation, feedback and error handling.

- **Technical approach:**
    - Implemented a three-stage password recovery architecture:
        1. Request OTP.
        2. Verify OTP and issue a temporary reset token.
        3. Validate the reset token and update the password.
    - Separated business logic, controllers, routes, database models, validation and utility functions.
    - Used cryptographically secure random values for OTP and reset token generation.
    - Stored OTP hashes and reset token hashes instead of their plaintext values.
    - Used MongoDB atomic operations and conditional updates for concurrency control.
    - Used MongoDB transactions to maintain consistency during password reset.
    - Implemented token versioning for invalidating previously issued JWTs.
    - Developed a multi-step frontend using React, Next.js and TypeScript.

- **Subtasks:**
    - [x] Analyse password recovery requirements.
    - [x] Design password recovery architecture and API flow.
    - [x] Design the PasswordReset database schema.
    - [x] Configure email delivery service.
    - [x] Implement secure OTP generation and hashing.
    - [x] Implement OTP request API.
    - [x] Implement OTP expiration.
    - [x] Implement OTP resend restrictions.
    - [x] Implement hourly OTP request limits.
    - [x] Implement concurrency control for OTP issuance.
    - [x] Implement OTP verification API.
    - [x] Implement verification attempt limits.
    - [x] Implement timing-safe hash comparison.
    - [x] Implement secure reset token generation and hashing.
    - [x] Implement reset token expiration.
    - [x] Implement password validation.
    - [x] Implement password reset API.
    - [x] Implement transaction-based password updates.
    - [x] Implement reset token invalidation.
    - [x] Implement successful password reset cooldown.
    - [x] Implement JWT invalidation through token versioning.
    - [x] Implement frontend OTP request component.
    - [x] Implement frontend OTP verification component.
    - [x] Implement frontend password reset component.
    - [x] Implement OTP resend countdown.
    - [x] Implement frontend loading states and error handling.
    - [x] Implement automatic logout for invalidated authentication tokens.
    - [x] Perform functional and end-to-end testing.

- **Implementation details:**

    ##### 1. Database design

    Created a dedicated PasswordReset collection to manage temporary password recovery state independently of the user authentication collection.

    The schema manages:

    - User identification.
    - Email address.
    - OTP hash.
    - OTP issuance and expiration timestamps.
    - OTP verification attempts.
    - OTP request count and request window.
    - Verification timestamp.
    - Reset token hash and expiration timestamp.
    - Password reset completion timestamp.
    - Document expiration through a TTL index.

    A unique index on userId ensures that each user has only one password reset document.

    ##### 2. OTP request

    - Normalised the submitted email address.
    - Checked whether the associated user exists without exposing account existence through the public response.
    - Enforced resend restrictions, hourly request limits and successful reset cooldown.
    - Generated a cryptographically secure 6-digit OTP.
    - Hashed the OTP before storing it.
    - Used conditional atomic database updates to prevent concurrent requests from bypassing restrictions.
    - Invalidated previous OTP and reset token state when issuing a new OTP.
    - Attempted email delivery only after successful database persistence.

    ##### 3. OTP verification

    - Validated the submitted email and OTP.
    - Checked OTP existence, expiration and verification attempt limits.
    - Used timing-safe comparison for OTP hash verification.
    - Incremented the verification attempt counter atomically for incorrect OTP submissions.
    - Invalidated the OTP after successful verification.
    - Generated a cryptographically secure temporary reset token.
    - Stored only the reset token hash in the database.
    - Returned the plaintext reset token to the frontend for the subsequent password reset request.

    ##### 4. Password reset

    - Validated the reset token and new password.
    - Hashed the submitted reset token and located the corresponding valid password reset document.
    - Checked reset token expiration.
    - Hashed the new password using Argon2.
    - Used a MongoDB transaction to update the user password and password reset document.
    - Invalidated the reset token after successful password reset.
    - Recorded the password reset completion timestamp.
    - Incremented the user's authentication token version.
    - Enforced a 24-hour cooldown after successful password reset.
    - Implemented transaction rollback to prevent inconsistent database state if an operation fails.

    ##### 5. Authentication and session invalidation

    - Introduced tokenVersion in the user authentication model.
    - Included tokenVersion in newly issued JWTs.
    - Updated authentication middleware to compare the JWT token version against the current database value.
    - Incremented tokenVersion after a successful password reset.
    - Ensured that previously issued JWTs become invalid.
    - Implemented frontend handling of unauthorised responses through an Axios interceptor.

    ##### 6. Frontend implementation

    Developed three separate components:

    - RequestOtp: Accepts the user's email and initiates password recovery.
    - VerifyOtp: Accepts the OTP, handles verification and manages OTP resend functionality.
    - ResetPassword: Accepts and validates the new password and submits the reset request.

    Used parent component state to manage the current recovery step, email address and temporary reset token.

    Implemented a timestamp-based resend countdown using Date.now(), useEffect(), setInterval() and interval cleanup.

    Used an absolute resend deadline instead of decrementing a counter to reduce countdown inaccuracies caused by browser timer throttling.

    Implemented loading states, input validation, toast notifications and guards against overlapping verification and resend operations.

    ##### 7. Security policies

    | Security parameter | Implemented policy |
    |---|---|
    | OTP length | 6 digits |
    | OTP validity | 5 minutes |
    | OTP resend interval | 60 seconds |
    | Maximum OTP requests | 5 per hour |
    | Maximum OTP verification attempts | 5 per issued OTP |
    | Reset token validity | 10 minutes |
    | Successful password reset cooldown | 24 hours |
    | Password length | 8–72 characters |
    | Password character policy | Uppercase and lowercase English letters permitted |
    | Password hashing | bcrypt (cost factor 12) |
    | OTP storage | Hashed |
    | Reset token storage | Hashed |
    | Existing JWT invalidation | Token versioning |

- **Files modified:**

    ##### Backend

    - `models/passwordReset.js`
    - `models/auth.js`
    - `services/PasswordReset/requestOtp.js`
    - `services/PasswordReset/verifyOtp.js`
    - `services/PasswordReset/resetPassword.js`
    - `utils/otpUtils.js`
    - `utils/resetTokenUtils.js`
    - `utils/compareHashes.js`
    - Email service.
    - Password reset controllers and routes.
    - Password reset validation schemas.
    - Authentication middleware.
    - Login and signup logic.
    - Token version migration logic.
    - Password reset test files and test utilities.

    ##### Frontend

    - `stack/src/components/password-reset/RequestOtp.tsx`
    - `stack/src/components/password-reset/VerifyOtp.tsx`
    - `stack/src/components/password-reset/ResetPassword.tsx`
    - Password recovery parent component.
    - Password reset API service functions.
    - Authentication and Axios interceptor configuration.
    - Login interface and password recovery navigation.

- **Testing performed:**

    Performed backend API testing using Postman, frontend functional testing and end-to-end testing of the password recovery workflow.

    Testing scope:

    - OTP generation and email delivery.
    - Valid and invalid OTP submissions.
    - OTP expiration.
    - OTP resend restrictions.
    - OTP request rate limiting.
    - OTP verification attempt limits.
    - Concurrent OTP request handling.
    - Reset token generation and validation.
    - Reset token expiration and reuse prevention.
    - Password validation.
    - Successful password reset.
    - Transaction-based password updates.
    - Password reset cooldown.
    - Previously issued JWT invalidation.
    - Login using the updated password.
    - Frontend navigation between password recovery stages.
    - OTP resend countdown.
    - Frontend loading states and error handling.

    Also established an automated testing foundation using:

    - Node.js built-in test runner.
    - Test database connection and disconnection helpers.
    - Database cleanup helpers.
    - Reusable test data factories.
    - Test fixtures.

    Comprehensive automated regression testing and final documentation of individual test results remain future improvements.

- **Challenges:**

    ##### Challenge 1: Concurrent OTP requests

    - **Problem description:** Multiple simultaneous OTP requests could potentially bypass resend restrictions if validation and database updates were performed separately.
    - **Root cause:** A race condition between reading the password reset document and updating it.
    - **Investigation:** Studied MongoDB atomic operations, conditional filters, unique indexes and aggregation pipeline updates.
    - **Selected solution:** Conditional findOneAndUpdate() with atomic updates and duplicate-key error handling.
    - **Reason:** Prevent multiple concurrent requests from successfully satisfying the same eligibility conditions.
    - **Verification required:** Execute two simultaneous eligible OTP requests and verify that only one successfully persists a new OTP.
    - **Evidence:** Final concurrency test output to be documented.

    ##### Challenge 2: Maintaining database consistency

    - **Problem description:** Updating the user password and invalidating the reset token involves modifying separate documents.
    - **Root cause:** Independent database operations can partially succeed, leaving the application in an inconsistent state.
    - **Investigation:** Studied MongoDB transactions, sessions, transaction commits and rollback mechanisms.
    - **Selected solution:** MongoDB transactions.
    - **Reason:** Ensure that password updates, token version increments and reset token invalidation either succeed together or fail together.

    ##### Challenge 3: Invalidating existing JWTs

    - **Problem description:** Previously issued JWTs could remain valid even after the user's password was changed.
    - **Root cause:** JWTs are not automatically invalidated when a password changes.
    - **Selected solution:** Token versioning.
    - **Reason:** Allow authentication middleware to reject previously issued tokens without maintaining an individual token blacklist.
    - **Trade-off:** Authentication requires checking the current token version against the database, introducing additional database access.

    ##### Challenge 4: Account enumeration

    - **Problem description:** An attacker could use password recovery responses to determine whether an email address is registered.
    - **Root cause:** Different API responses for registered and unregistered email addresses could expose account information.
    - **Selected solution:** Generic public responses and consistent error handling for OTP requests.
    - **Reason:** Reduce the exposure of registered account information.
    - **Limitation:** Response timing differences may still require additional mitigation.

    ##### Challenge 5: Accurate frontend countdown

    - **Problem description:** Counter-based countdowns can become inaccurate when browser timers are throttled.
    - **Root cause:** setInterval() does not guarantee execution at exact time intervals.
    - **Selected solution:** Timestamp-based countdown using an absolute resend deadline.
    - **Reason:** Calculate remaining time from actual elapsed time instead of relying on the number of interval executions.
    - **Additional consideration:** The frontend countdown improves user experience, while the backend remains responsible for enforcing the actual resend restriction.

- **Learning outcomes:**

    ##### Backend engineering

    - Secure authentication and password recovery architecture.
    - Multi-stage API design.
    - Separation of concerns.
    - Service-layer architecture.
    - Input validation and error handling.
    - Defensive backend engineering.

    ##### Cybersecurity

    - Cryptographically secure random value generation.
    - OTP and reset token hashing.
    - Timing-safe hash comparison.
    - Account enumeration mitigation.
    - Rate limiting and brute-force attack mitigation.
    - OTP and reset token lifecycle management.
    - JWT lifecycle management and token invalidation.
    - Understanding client-side and server-side security boundaries.

    ##### Database engineering

    - Race conditions and concurrency control.
    - Atomicity.
    - MongoDB conditional filters.
    - Aggregation pipeline updates.
    - Unique indexes and database-level constraints.
    - Duplicate-key error handling.
    - MongoDB transactions.
    - Transaction rollback mechanisms.
    - TTL indexes and temporary data lifecycle management.

    ##### Frontend engineering

    - Multi-step form architecture.
    - React state management.
    - TypeScript event types and union types.
    - React effect dependencies.
    - Interval creation and cleanup.
    - Timestamp-based countdown implementation.
    - API integration.
    - Loading states and prevention of overlapping operations.
    - Axios interceptors and centralised authentication error handling.

    ##### Software testing

    - Manual API testing.
    - Functional testing.
    - End-to-end testing.
    - Automated integration testing fundamentals.
    - Test database lifecycle management.
    - Reusable test fixtures and factories.
    - Identification of edge cases and failure scenarios.

    ##### System design and engineering judgement

    - Evaluating architectural alternatives.
    - Understanding consistency and partial failures.
    - Identifying security vulnerabilities during development.
    - Understanding trade-offs between reliability, security and performance.
    - Designing for failure rather than only successful execution.
    - Documenting technical decisions and known limitations.

- **Evidence:**
    - Relevant backend and frontend source files.
    - PasswordReset database schema.
    - Password recovery API endpoints.
    - Postman API testing results.
    - OTP email delivery.
    - Frontend password recovery workflow.
    - Authentication token invalidation behaviour.
    - Concurrency test observations.
    - Git commit references: [Add commit hashes]
    - Pull request reference: [Add PR link]
    - Final concurrency test evidence: [Attach test output]

- **Status:** Completed.

    Core backend and frontend functionality has been implemented and functional testing has been performed. Further automated regression testing and production hardening remain possible improvements.

- **Limitations and future improvements:**

    ##### 1. Email delivery reliability

    SMTP submission failure is logged after the database write, which means a failed submission can still consume an OTP issuance and start the resend timer.

    Consequently:

    - The OTP hash has already been stored.
    - The OTP request counter has already increased.
    - The 60-second resend restriction has started.
    - The user may not receive the OTP.

    **Why did I persist the OTP before sending the email?**

    Sending the email first introduces another consistency problem. The user could receive an OTP that was never successfully stored in the database. Concurrent requests could also send multiple OTPs before database-level restrictions are enforced.

    **Future improvement:**

    Implement delivery-status tracking or reliable background email dispatch using:

    - Transactional outbox pattern.
    - Background workers.
    - Message queues.
    - Retry mechanisms.
    - Email delivery monitoring.

    ##### 2. Frontend and backend countdown synchronisation

    The frontend calculates the resend deadline using its local timestamp after receiving the API response.

    Network latency and differences between client-side and server-side timestamps may result in minor inconsistencies.

    **Future improvement:** Return an authoritative resend deadline or remaining cooldown duration from the backend to improve synchronisation.

    ##### 3. Automated testing coverage

    Functional testing has been performed, but comprehensive automated regression testing would improve long-term maintainability.

    **Future improvement:** Expand automated testing to cover:

    - Concurrent OTP issuance.
    - Concurrent OTP verification.
    - Concurrent reset token consumption.
    - Transaction failures and rollback.
    - Email service failures.
    - Rate limit boundary conditions.
    - OTP and reset token expiration boundaries.
    - Security-related edge cases.

    ##### 4. Distributed rate limiting

    Current OTP restrictions are primarily enforced at the account and database level.

    An attacker could potentially target multiple accounts instead of repeatedly targeting a single account.

    **Future improvement:** Introduce additional IP-based and distributed rate limiting using suitable infrastructure such as Redis.

    ##### 5. Account enumeration through timing differences

    Generic responses reduce direct account enumeration but do not necessarily eliminate timing-based information leakage.

    **Future improvement:** Analyse response timing differences and consider asynchronous email dispatch and more consistent request processing.

    ##### 6. Recovery methods

    Email-based OTP recovery is currently supported.

    **Future improvement:** Introduce additional recovery methods, such as SMS-based OTP verification, when suitable infrastructure and testing resources are available.

    ##### 7. Password policy

    The letters-only password restriction limits the characters that users can include in their passwords.

    **Future improvement:** Adopt a more flexible production password policy that supports longer passphrases, additional characters and compromised-password screening.

    ##### 8. Countdown persistence

    The frontend resend deadline is maintained in component state. Refreshing the page or unmounting the password recovery component may reset the displayed countdown.

    However, the backend continues to enforce the actual resend restriction.

    **Future improvement:** Restore the authoritative resend deadline from the backend or persist the relevant non-sensitive countdown state across page refreshes.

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
