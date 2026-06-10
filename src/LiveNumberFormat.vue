<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import LiveNumberFormat from "live-number-format";

const props = defineProps({
    modelValue: { type: [String, Number], default: "" },
    formatStyle: { type: String, default: "thousand" },
    allowNegative: { type: Boolean, default: true },
    decimalScale: { type: Number, default: Infinity },
    integerScale: { type: Number, default: Infinity },
    stripLeadingZeroes: { type: Boolean, default: false },
    allowDecimalReplacement: { type: Boolean, default: false },
    debounceTime: { type: Number, default: 300 },
    maxUndoStackSize: { type: Number, default: 500 },
});

const emit = defineEmits(["update:modelValue"]);

const input = ref(null);

let formatter = null;

const options = () => ({
    formatStyle: props.formatStyle,
    allowNegative: props.allowNegative,
    decimalScale: props.decimalScale,
    integerScale: props.integerScale,
    stripLeadingZeroes: props.stripLeadingZeroes,
    allowDecimalReplacement: props.allowDecimalReplacement,
    debounceTime: props.debounceTime,
    maxUndoStackSize: props.maxUndoStackSize,
});

const sync = () => {
    if (input.value.value !== String(props.modelValue ?? "")) {
        emit("update:modelValue", input.value.value);
    }
};

const createFormatter = () => {
    formatter?.destroy();
    formatter = new LiveNumberFormat(input.value, options());
};

onMounted(() => {
    input.value.value = props.modelValue ?? "";
    createFormatter();
    sync();

    // The formatter mutates el.value inside its own listeners; these run after
    // it (registered later) and on keyup for undo/redo, which fires no input event.
    input.value.addEventListener("input", sync);
    input.value.addEventListener("keyup", sync);
});

onBeforeUnmount(() => {
    input.value.removeEventListener("input", sync);
    input.value.removeEventListener("keyup", sync);
    formatter?.destroy();
    formatter = null;
});

watch(
    () => props.modelValue,
    (value) => {
        if (!formatter) return;
        value = value == null ? "" : String(value);
        if (value === input.value.value) return;
        input.value.value = value ? formatter.format(value) : "";
        sync();
    }
);

watch(options, () => {
    if (!formatter) return;
    createFormatter();
    input.value.value = input.value.value ? formatter.format(input.value.value) : "";
    sync();
});

defineExpose({
    getRawValue: () => formatter?.getRawValue() ?? "",
    getFloatValue: () => formatter?.getFloatValue() ?? 0,
    focus: () => input.value?.focus(),
});
</script>

<template>
    <input ref="input" type="text" />
</template>
