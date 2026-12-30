![Secure Agent Execution](../../../public/images/secure-agent-execution-readme.png)

# Secure Agent Execution

How can AI agents execute useful tasks safely without unrestricted access to sensitive systems?

This portfolio case study models six fixed access decisions across the workspace, network, and development server. The lab is a browser-only simulation: it cannot execute commands, send requests to devices, or access credentials. It distinguishes simulated policy tests from observations in the original pilot.

## Run locally

From the portfolio root, use `npm ci`, then `npm run dev` and open `/projects/secure-agent-execution`.

To verify the policy data: `node --test app/projects/secure-agent-execution/permissions.test.mjs`.

## Structure

- `page.js`: project layout and business question
- `components/InteractiveLab.js`: selected category and test state
- `components/ArchitectureDiagram.js`, `PermissionTests.js`, `PermissionMatrix.js`: simulation views
- `components/TestEvidence.js`, `AgentWorkflow.js`: results and workflow
- `permissions.js`: fixed, shared simulation rules
- `case-study.module.css`: responsive styles scoped to the case study

The case study intentionally omits private infrastructure identifiers, access credentials, personal data, and live system controls. It is not a comprehensive security audit.
