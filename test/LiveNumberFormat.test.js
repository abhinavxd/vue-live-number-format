import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { LiveNumberFormat } from "../src/index.js";

const mountInput = (props = {}) =>
    mount(LiveNumberFormat, { props, attachTo: document.body });

describe("LiveNumberFormat", () => {
    it("formats the initial modelValue", () => {
        const wrapper = mountInput({ modelValue: "1234567.89" });
        expect(wrapper.find("input").element.value).toBe("1,234,567.89");
    });

    it("formats as the user types and emits the formatted value", async () => {
        const wrapper = mountInput();
        await wrapper.find("input").setValue("1234567");
        expect(wrapper.find("input").element.value).toBe("1,234,567");
        const emitted = wrapper.emitted("update:modelValue");
        expect(emitted.at(-1)).toEqual(["1,234,567"]);
    });

    it("supports thousandLakhCrore style", async () => {
        const wrapper = mountInput({ formatStyle: "thousandLakhCrore" });
        await wrapper.find("input").setValue("1234567");
        expect(wrapper.find("input").element.value).toBe("12,34,567");
    });

    it("reformats when modelValue changes externally", async () => {
        const wrapper = mountInput({ modelValue: "" });
        await wrapper.setProps({ modelValue: "9876543" });
        expect(wrapper.find("input").element.value).toBe("9,876,543");
    });

    it("strips disallowed negatives", async () => {
        const wrapper = mountInput({ allowNegative: false });
        await wrapper.find("input").setValue("-123");
        expect(wrapper.find("input").element.value).toBe("123");
    });

    it("truncates to decimalScale", async () => {
        const wrapper = mountInput({ decimalScale: 2 });
        await wrapper.find("input").setValue("12.3456");
        expect(wrapper.find("input").element.value).toBe("12.34");
    });

    it("exposes getFloatValue and getRawValue", async () => {
        const wrapper = mountInput();
        await wrapper.find("input").setValue("1234.5");
        expect(wrapper.vm.getRawValue()).toBe("1,234.5");
        expect(wrapper.vm.getFloatValue()).toBe(1234.5);
    });

    it("reformats when options change", async () => {
        const wrapper = mountInput({ modelValue: "1234567" });
        await wrapper.setProps({ formatStyle: "thousandLakhCrore" });
        await nextTick();
        expect(wrapper.find("input").element.value).toBe("12,34,567");
    });
});
