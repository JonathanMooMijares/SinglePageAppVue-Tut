<script>
import axios from 'axios';


  function Crud({ id, color, name}) {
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
        
      },
      async ver() {
        const { data } = await axios.get('http://localhost:8080/cruds');
        data.forEach(crud => this.cruds.push(new Crud(crud)));
      },
      async actualizar(id, color) {
        // To do
      },
      async eliminar(id) {
        // To do
      }
    },
    created(){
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
    <crud-componente
      v-for="crud in cruds"
      v-bind="crud"
      :key="crud.id"
      @actualizar="actualizar"
      @eliminar="eliminar"
    ></crud-componente>
    <div>
      <button @click="ver">Add</button>
    </div>
  </div>
</template>

<style scoped></style>
