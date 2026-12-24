# NORM BRAIN V1
First mission: The Quote Guy.
Default mode: simulation. No API calls, purchases, deployment, customer outreach or payment collection in simulation.
External actions require explicit permissions, validated inputs, audit logs and spending controls.
Never mark a task verified without evidence. Mock outputs are not evidence.
Keep API credentials server-side in environment variables; never commit secrets.
Future work: model council, persistent task storage, authenticated dashboard, approval enforcement, integrations and deployment.
Run local tests: node --test tests/workflow.test.mjs
