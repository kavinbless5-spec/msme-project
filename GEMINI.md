# MSME Control Tower Project Guidelines

## Backend Development Standards
- **Function Exports:** All backend logic, controllers, and services must use the `exports.functionName = ...` syntax (CommonJS style) to maintain consistency across the operational modules.
- **Database:** Adhere strictly to the `db_schema.sql` for all table interactions.
- **Manual Execution:** Do not configure scripts to automatically start the backend server. The user will manually trigger the server via `node` or `npm run start` commands.

## Frontend Development Standards
- **Framework:** React with TypeScript (as initialized).
- **Manual Execution:** Do not start the Vite development server automatically. The user will manually run `npm run dev`.

## Project Structure
- `/backend`: Node.js operational logic and balancing engine.
- `/frontend`: React-based dashboard and management interface.
- `/docs`: (Optional) Additional architectural notes.

## Execution Flow
1. **Research:** Analyze requirements and existing schema.
2. **Strategy:** Plan the specific module implementation.
3. **Execution:** Apply surgical code changes.
4. **Validation:** Manually verify logic (since auto-start is disabled).
