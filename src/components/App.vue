<script>
import axios from 'axios';


function Crud({ id, color, name }) {
  this.id = id;
  this.color = color;
  this.name = name;
}

import CrudComponente from '@/components/CrudComponente.vue';


export default {
  data() {
    return {
      cruds: []
    }
  },
  methods: {
    async agregar() {
      const colorAleatorio = Math.random() < 0.5 ? 'red' : 'green';

      const nombreAleatorio = Math.random().toString(36).substring(2, 8);

      const nuevoCrud = {
        color: colorAleatorio,
        name: nombreAleatorio
      };
      const { data } = await axios.post('http://localhost:8080/cruds', nuevoCrud);
      this.cruds.push(new Crud(data));

    },
    async ver() {
      const { data } = await axios.get('http://localhost:8080/cruds');
      data.forEach(crud => this.cruds.push(new Crud(crud)));
    },
    async actualizar(id, color, name) {
      const actualizacionCrud = {color, name, id}
      await axios.put(`http://localhost:8080/cruds/${id}`, actualizacionCrud);
      this.cruds.find(crud => crud.id === id).color = color;
    },
    async eliminar(id) {
      await axios.delete(`http://localhost:8080/cruds/${id}`);
      let index = this.cruds.findIndex(crud => crud.id === id);
      this.cruds.splice(index, 1);
    }
  },
  created() {
    this.ver();
  },
  components: {
    CrudComponente
  }
}
</script>

<template>
  <div id="app">
    <div class="heading">
      <h1>Cruds</h1>
    </div>
    <CrudComponente v-for="crud in cruds" v-bind="crud" :key="crud.id" @actualizar="actualizar" @eliminar="eliminar">
    </CrudComponente>
    <div>
      <button @click="agregar">Add</button>
    </div>
  </div>
</template>

<style scoped></style>
