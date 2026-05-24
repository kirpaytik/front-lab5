<script setup>
import { ref } from "vue";

const props = defineProps({
    amount: {
        type: Number,
        default: 1
    }
});

const emit = defineEmits([
    "button-clicked"
]);

const count = ref(0);

function click() {
    count.value += props.amount;
    emit("button-clicked");
}
</script>

<template>

    <div class="clicker">

        <div class="count">
            {{ count }}
        </div>

        <div @click="click">
            <slot></slot>
        </div>
    </div>
</template>

<style scoped>
.clicker {
    border: 1px solid black;

    padding: 10px;

    width: 120px;

    text-align: center;
}

.count {
    margin-bottom: 10px;
    font-size: 20px;
}
</style>
