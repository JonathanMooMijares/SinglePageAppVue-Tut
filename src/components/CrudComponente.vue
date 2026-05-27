<template>
    <div class="crud">
        <div class="col-1">
            <img :src="image" />
        </div>
        <div class="col-2">
            <h3>Name: {{ name }}</h3>
            <select :value="color" @change="actualizar">
                <option v-for="col in ['red', 'green']" :value="col" :key="col">{{ col }}</option>
            </select>
            <button @click="eliminar">Eliminar</button>
        </div>
    </div>
</template>

<script>
export default {
    computed: {
        image() {
            return `/src/assets/image/${this.color}.png`;
        }
    },
    methods: {
        actualizar(val) {
            this.$emit('actualizar', this.id, val.target.selectedOptions[0].value, this.name);
        },
        eliminar() {
            this.$emit('eliminar', this.id);
        }
    },
    props: ['id', 'color', 'name'],
    filters: {
        properCase(string) {
            return string.charAt(0).toUpperCase() + string.slice(1);
        }
    }
}
</script>
