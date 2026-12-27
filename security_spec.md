# Especificação de Segurança — CJ Criativo 2027

## 1. Invariantes de Dados

1. Nenhum cliente pode ler, listar, editar ou apagar dados de outro cliente (`ownerId == request.auth.uid`).
2. Mensagens públicas de contacto (`/contact_messages`) e pedidos públicos de proposta (`/public_proposals`) aceitam apenas `create` validado e negam qualquer leitura a não-administradores (isolamento de PII).
3. Nenhum utilizador pode atribuir a si próprio privilégios administrativos (`role` fixo em `'client'`).
4. Todos os timestamps (`createdAt`, `updatedAt`) devem coincidir estritamente com `request.time`.
5. Campos imutáveis (`uid`, `ownerId`, `createdAt`, `reference`) nunca podem ser alterados em `update`.
6. Estados terminais (`concluido`, `cancelado`, `fechado`) bloqueiam atualizações subsequentes por clientes.
7. Identificadores de documento validam regex `^[a-zA-Z0-9_\-]+$` e tamanho máximo de 128 caracteres.
8. Todas as strings validam tamanho mínimo e máximo; todas as escritas usam `hasAll` + `hasOnly` (em `create`) e `affectedKeys().hasOnly` (em `update`).

## 2. "Dirty Dozen" Payloads (Vetores de Ataque Bloqueados)

1. **Identity Spoofing em `/users/{userId}`**: `{ uid: "outro-uid", role: "client", ... }` -> PERMISSION_DENIED.
2. **Self-Assigned Role Escalation**: `{ uid: auth.uid, role: "admin", ... }` -> PERMISSION_DENIED.
3. **Shadow Field Injection em `/contact_messages`**: `{ name, email, phone, subject, message, status: "novo", createdAt: serverTimestamp, isVerified: true }` -> PERMISSION_DENIED.
4. **PII Leak em `/contact_messages` (list/get como cliente)**: -> PERMISSION_DENIED.
5. **PII Leak em `/public_proposals` (list/get como visitante)**: -> PERMISSION_DENIED.
6. **Spoofed Admin Email (`email_verified: false`)**: -> PERMISSION_DENIED.
7. **Cross-Tenant Proposal Read em `/proposals`**: Query sem `where('ownerId', '==', auth.uid)` -> PERMISSION_DENIED.
8. **Fake Client Timestamp em `/proposals`**: `{ ..., createdAt: "2020-01-01T00:00:00Z" }` -> PERMISSION_DENIED.
9. **Resource Poisoning / ID Longo**: ID com 500 caracteres em `/users/{id}` -> PERMISSION_DENIED.
10. **Status Jump em `/support_tickets` create**: `{ ..., status: "fechado", adminReply: "Aprovado" }` -> PERMISSION_DENIED.
11. **Terminal State Tampering em `/proposals` update**: Cliente tenta reabrir proposta `cancelado` ou alterar `adminNote` -> PERMISSION_DENIED.
12. **Client Project Forgery**: Cliente tenta criar/alterar documento em `/client_projects` -> PERMISSION_DENIED.
