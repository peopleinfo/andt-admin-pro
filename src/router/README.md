# Routing

This project uses React Router. Even though it is on V7, the V6 docs are still recommended: https://reactrouter.com/en/6.28.1/ (both docs are not great).

## Router Directory

```bash
├── router
│   ├── constants.ts                      # Route allowlist
│   ├── extra-info                        # Extra route metadata
│   │   ├── index.ts
│   │   ├── route-path.ts                 # Route paths for navigation, centralized for easy updates
│   │   └── order.ts                      # Route menu order
│   ├── guards.tsx                        # Route guards
│   ├── router-global-hooks.ts            # Global router hooks
│   ├── routes
│   │   ├── core                          # Core routes
│   │   ├── modules                       # Dynamic routes
│   │   └── static                        # Static routes
│   ├── types.ts                          # Route type definitions
│   └── utils.ts                          # Route utilities
```

## Router Components

Only the commonly used ones in this project are listed:

| Component   | Purpose            | Notes                         |
|-------------|--------------------|-------------------------------|
| `<Link>`    | Navigation         | Used for page navigation      |
| `<Outlet/>` | Render container   | Renders nested routes         |

## Hooks

### useMatches

Returns all route objects matched by the current route.

```ts
import { useMatches } from "react-router";
const matches = useMatches();
console.log(matches);
// Output: [{ pathname: '/path', params: {}, data: {} }, ...]
```

Based on `useMatches()`, the project provides a `useCurrentRoute` hook to get the latest route info.

### useParams

Returns params for dynamic routes.

```ts
import { useParams } from "react-router";
const { id: templateId } = useParams<{ id: string }>();
```

### useNavigate

Route navigation.

```ts
import { useNavigate } from "react-router";
const navigate = useNavigate();
navigate("/path");
```

### useLocation

Returns the current location object.

```ts
import { useLocation } from "react-router";
const location = useLocation();
console.log(location);
// Output: { pathname: '/path', search: '?x=1&y=2', hash: '', state: null, key: 'default' }
```

### useSearchParams

Access route query parameters.

```ts
import { useSearchParams } from "react-router";
const [searchParams] = useSearchParams();
console.log(searchParams.get("x")); // Output the value of x
```

> For app development, consider using [nuqs](https://nuqs.47ng.com/) instead of `useSearchParams`. It manages **query parameters** as simply as `useState`.

```ts
import { useQueryState } from "nuqs";
const [hello, setHello] = useQueryState("hello", { defaultValue: "" });
```

### useOutlet

Returns the element generated from the route.

```ts
import { useOutlet } from "react-router";
const outlet = useOutlet();
console.log(outlet); // Output: <div>...</div>
```

Route caching is implemented with this API.

## Route Guards and Hooks

Route guards and hooks are defined in `src/router/guard`.

- `auth-guard.tsx` Route guard for auth checks
- `common-gurard.ts` Non-auth guard logic, supports loading animation and other intercepts
