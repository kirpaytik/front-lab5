<script setup>
import Clicker from "./components/Clicker.vue";

function handleClick(index) {
    alert(`Clicker ${index} clicked!`);
}
</script>

<template>

    <div class="container">

        <Clicker
            v-for="index in 100"
            :key="index"
            :amount="index"
            @button-clicked="handleClick(index)">

            <button>
                Click {{ index }}
            </button>
        </Clicker>
    </div>
</template>

<style>
body {
    margin: 0;

    font-family: Arial, sans-serif;
}

.container {
    display: flex;

    flex-wrap: wrap;

    gap: 10px;

    padding: 20px;
}
</style>
