## Fake Directory Overview

Mock backend data, mainly for frontend development and debugging.

| File                   | Description                         |
|------------------------|-------------------------------------|
| `utils.ts`             | API response helper functions       |
| `auth.fake.ts`         | Auth APIs (login, logout, etc.)     |
| `user.fake.ts`         | User info APIs                      |
| `async-routes.fake.ts` | Dynamic route APIs                  |
| `constants.ts`         | Constant data                       |
| ...                    | ...                                 |

## Fake File Notes

A typical fake file looks like this:

> Filename: `auth.fake.ts`. The middle suffix (`.fake.`) is required.

```ts
import { defineFakeRoute } from "vite-plugin-fake-server/client";

import { resultSuccess } from "./utils";

export default defineFakeRoute([
 {
  url: "/logout",
  timeout: 1000,
  method: "post",
  response: () => resultSuccess({}),
 },
]);
```

## Suggested Usage in This Project

Create one fake file per page, and name it the same as the page.
