<template>
  <router-link to = "/">List</router-link>
  <router-link to = "/archive">Archive</router-link>
  <router-view/>
</template>

<script>


export default {
  name: 'App',
  components: {
     
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
body{
  background : #2c3e50;
}
a{
  text-decoration: none;
  padding : 10px;
  font-size: 30px;
  background : crimson;
  color : white;
  margin : 5px;
  border-radius : 10px;
}
a:hover{
  color: aquamarine;
}
</style>
