# vue-live-number-format

[![npm](https://img.shields.io/npm/v/vue-live-number-format)](https://www.npmjs.com/package/vue-live-number-format)

Vue 3 component for live as-you-type number & currency formatting. Wraps [liveNumberFormat.js](https://github.com/abhinavxd/liveNumberFormat.js).

All formatting behavior (cursor handling, undo/redo with Ctrl+Z / Ctrl+Y, format styles) comes from that library - only the usage changes: instead of attaching `new LiveNumberFormat(input, ...)` to an input yourself, you drop in a component and bind with `v-model`.

[View demo](https://abhinavxd.github.io/liveNumberFormat.js/) (the original library's demo; formatting is identical)

![output](https://github.com/abhinavxd/liveNumberFormat.js/assets/48166553/292b51d9-b2bd-4a74-9217-82c843de303d)

## Usage

```sh
npm i vue-live-number-format
```

```vue
<script setup>
import { ref } from "vue";
import { LiveNumberFormat } from "vue-live-number-format";

const amount = ref("");
</script>

<template>
    <LiveNumberFormat
        v-model="amount"
        format-style="thousand"
        :strip-leading-zeroes="false"
        :allow-negative="true"
        :integer-scale="20"
        :decimal-scale="7"
    />
</template>
```

Same options as the original library, as props:

- `format-style`: `thousandLakhCrore`, `thousand` (default), or `tenThousand`
- `strip-leading-zeroes`: default `false`
- `allow-negative`: default `true`
- `integer-scale`: max integer digits, defaults to `Infinity`
- `decimal-scale`: max decimal digits, defaults to `Infinity`

Or register globally as a plugin:

```js
import { createApp } from "vue";
import VueLiveNumberFormat from "vue-live-number-format";

createApp(App).use(VueLiveNumberFormat);
```

`v-model` holds the formatted string (e.g. `"12,34,567.89"`). Non-prop attributes (`placeholder`, `disabled`, `class`, ...) fall through to the underlying `<input>`.

Methods exposed via template ref:

```vue
<LiveNumberFormat ref="amountInput" v-model="amount" />
```

```js
amountInput.value.getRawValue();   // formatted string, same as v-model
amountInput.value.getFloatValue(); // parsed Number, 0 if empty/invalid
amountInput.value.focus();
```

## Development

```sh
npm install
npm run dev    # demo app
npm test       # vitest
npm run build  # library build to dist/
```

## Attribution

Formatting logic from [liveNumberFormat.js](https://github.com/abhinavxd/liveNumberFormat.js), which forks its regex from [cleave-zen](https://github.com/nosir/cleave-zen).

## License

MIT
