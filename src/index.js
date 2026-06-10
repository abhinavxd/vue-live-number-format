import LiveNumberFormat from "./LiveNumberFormat.vue";

export { LiveNumberFormat };

export default {
    install(app) {
        app.component("LiveNumberFormat", LiveNumberFormat);
    },
};
