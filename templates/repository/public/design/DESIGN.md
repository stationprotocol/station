# Design

This repository's interfaces are drawn with a design system. Every raw value in
a stylesheet resolves to one of its tokens.

| File | Authored | Role |
|---|---|---|
| `system.json` | yes | Names the system. One line. |
| `overrides.json` | yes | This repository's deltas. Usually empty. |
| `tokens.json` | no | The resolved token set. Generated. |
| `tokens.css` | no | The custom properties. Generated from `tokens.json`. |

The default is **Neue**: achromatic surfaces separated by 1px rules, one sans at
two weights, monospace for anything machine-authored, and chroma reserved for
status and syntax. Six layout shells ship with it in `shells.css`.

## Changing the system

```
station add <other>-asset      # install it
# set "system" in system.json to its id
station check --fix            # regenerate tokens.json and tokens.css
```

## Overriding within the system

Put the delta in `overrides.json` under the group it belongs to. It is merged
over the system before tokens are resolved, so a reference to it resolves too.

```json
{ "tokens": { "colors": { "primary": "oklch(0.55 0.18 250)" } } }
```

Never edit `tokens.json` or `tokens.css`: `station check` fails on drift and
`station check --fix` overwrites both.
