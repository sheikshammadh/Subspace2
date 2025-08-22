# Chatbot Application (React Frontend)

## Features
- Email authentication (Nhost)
- Chats/messages: create, view, real-time updates (Hasura GraphQL)
- Chatbot powered by Hasura Action (triggers n8n + OpenRouter)
- All communication via GraphQL (no REST in frontend)
- Ready for Netlify deploy

## Setup

1. **Nhost/Hasura**
   - Set up Nhost project and Hasura backend.
   - Create `chats` and `messages` tables.
   - Enable Row-Level Security (RLS).
   - Permissions: only `user` role, restrict data per user.

2. **Hasura Actions**
   - Add Action: `sendMessage(chat_id, content)`, POST to n8n webhook.

3. **n8n Workflow**
   - Receive webhook, check ownership, call OpenRouter, save bot message via Hasura GraphQL.

4. **Frontend**
   - Set Nhost subdomain/region in `src/apollo/client.ts` and `src/auth/AuthProvider.tsx`.

5. **Deploy**
   - `npm run build` and deploy to Netlify.

## Notes
- All external API calls (OpenRouter) are via n8n.
- All frontend-backend uses GraphQL only.
- RLS and permissions are strictly enforced.
