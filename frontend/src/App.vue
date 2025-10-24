<template>
  <div id="app">
    <h1>Library App</h1>
    <router-link to="/">Home</router-link>
    <router-view></router-view>
  </div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style>
#app {
  font-family: Arial, sans-serif;
  padding: 20px;
}
router-link {
  text-decoration: none;
  color: blue;
}
</style>
