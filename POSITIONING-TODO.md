# Positioning: open items

Things left to do on the Salesforce positioning work started on 18 Dec 2026.

## 1. Deploy the loan rule engine demo

- Code: `~/Documents/code/salesforce/loan-rule-engine` (local git repo, not pushed yet).
- Status: built and checked against the `salesdesk` org on 18 Dec 2026, without changing it. 13/13 tests pass, 97% coverage.
- Not deployed anywhere yet. Decide where:
  - **Recommended:** push it to a public GitHub repo and record a 2 minute walkthrough (episode 7 in `~/Desktop/Salesforce recording outlines.html`).
  - For a clickable demo, sign up for a separate free Developer Edition org. Keep `salesdesk` for the MazaClass Agentforce build.
  - Never share org login credentials publicly. It breaks Salesforce licence terms and anyone could change the org.
- Deploy steps are in that repo's README (deploy, assign the `Loan_Rule_Engine` permission set, run `scripts/apex/seed.apex`).
- After deploying, link it from the RocketLoans case study on dhabale.com and darshandhabale.com.

## 2. Photo and intro video for dhabale.com

Deferred until everything else is done. Script it first, then record.

## 3. Email address on dhabale.com

Deferred until there is a domain email.
