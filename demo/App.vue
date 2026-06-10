<script setup>
import { ref } from "vue";
import { LiveNumberFormat } from "../src/index.js";

const thousand = ref("1234567.89");
const indian = ref("1234567");
const scaled = ref("");
const scaledInput = ref(null);
</script>

<template>
    <main>
        <h1>vue-live-number-format</h1>

        <section>
            <label>Thousand (1,234,567.89)</label>
            <LiveNumberFormat v-model="thousand" placeholder="Type a number" />
            <p>v-model: <code>{{ thousand }}</code></p>
        </section>

        <section>
            <label>Indian - thousandLakhCrore (12,34,567)</label>
            <LiveNumberFormat v-model="indian" format-style="thousandLakhCrore" />
            <p>v-model: <code>{{ indian }}</code></p>
        </section>

        <section>
            <label>Scales: integerScale=7, decimalScale=2, no leading zeroes, no negatives</label>
            <LiveNumberFormat
                ref="scaledInput"
                v-model="scaled"
                :integer-scale="7"
                :decimal-scale="2"
                :strip-leading-zeroes="true"
                :allow-negative="false"
            />
            <p>
                v-model: <code>{{ scaled }}</code>
                float: <code>{{ scaledInput?.getFloatValue() }}</code>
            </p>
        </section>
    </main>
</template>

<style>
body {
    font-family: sans-serif;
    margin: 2rem auto;
    max-width: 40rem;
}

section {
    margin-bottom: 2rem;
}

label {
    display: block;
    margin-bottom: 0.5rem;
}

input {
    font-size: 1rem;
    padding: 0.4rem 0.6rem;
    width: 20rem;
}
</style>
