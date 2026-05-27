window.Vue = require('vue');

import App from './components/App.vue/index.js';

const app = new Vue({
  el: '#app',
  components: {
    App
  },
  render: h => h(App)
});