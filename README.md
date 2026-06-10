# vue-live-number-format

Vue 3 input component for live as-you-type number and currency formatting. Wraps [live-number-format](https://github.com/abhinavxd/liveNumberFormat.js).

Formats numbers as the user types, with cursor position handling, undo/redo (Ctrl+Z / Ctrl+Y), and configurable integer/decimal limits. Supports thousand (1,234,567), Indian lakh/crore (12,34,567), and ten-thousand (123,4567) grouping.

## Install

```sh
npm install vue-live-number-format
```

## Usage

As a component:

```vue
<script setup>
import { ref } from "vue";
import { LiveNumberFormat } from "vue-live-number-format";

const amount = ref("");
</script>

<template>
    <LiveNumberFormat v-model="amount" format-style="thousandLakhCrore" :decimal-scale="2" />
</template>
```

Or as a plugin (registers `<LiveNumberFormat>` globally):

```js
import { createApp } from "vue";
import VueLiveNumberFormat from "vue-live-number-format";

createApp(App).use(VueLiveNumberFormat);
```

`v-model` holds the formatted string (e.g. `"12,34,567.89"`). Use the exposed `getFloatValue()` for the numeric value.

Non-prop attributes (`placeholder`, `disabled`, `class`, ...) fall through to the underlying `<input>`.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `modelValue` | String, Number | `""` | Bound via `v-model`; holds the formatted string. |
| `formatStyle` | String | `"thousand"` | `"thousand"`, `"thousandLakhCrore"`, or `"tenThousand"`. |
| `allowNegative` | Boolean | `true` | Allow a leading minus sign. |
| `decimalScale` | Number | `Infinity` | Max digits after the decimal mark. `0` disallows decimals. |
| `integerScale` | Number | `Infinity` | Max digits before the decimal mark. |
| `stripLeadingZeroes` | Boolean | `false` | Strip leading zeroes while typing. |
| `allowDecimalReplacement` | Boolean | `false` | Typing `.` again moves the decimal mark instead of being ignored. |
| `debounceTime` | Number | `300` | Debounce (ms) for pushing states to the undo stack. |
| `maxUndoStackSize` | Number | `500` | Max states kept for undo. |

## Exposed methods

Available via a template ref on the component:

| Method | Returns |
| --- | --- |
| `getRawValue()` | Formatted string, same as `v-model`. |
| `getFloatValue()` | Parsed `Number` (`0` if empty/invalid). |
| `focus()` | Focuses the input. |

## Development

```sh
npm install
npm run dev    # demo app
npm run build  # library build to dist/
```

## License

MIT
