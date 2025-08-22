# Messages Table Permissions

Set for role: `user`

- Select/Insert:  
  - Row-level check:  
    ```
    EXISTS (
      SELECT 1 FROM chats WHERE chats.id = messages.chat_id AND chats.user_id = X-Hasura-User-Id
    )
    ```