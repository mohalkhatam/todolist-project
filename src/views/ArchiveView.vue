<template>
  <div v-for="a in archive" :key="a.archiveId">
    <h3>{{ a.task }}</h3>
    <p>{{ a.time }}</p>
    <p>{{ a.date }}</p>
    <p>{{ a.status }}</p>
    <button @click = "deleteFromArchive(a.archiveId)">delete</button>
  </div>
</template>

<script>
import { ref, onMounted } from "vue";

export default {
  setup() {
    const archive = ref([]);

    onMounted(() => {
      const archiveList = localStorage.getItem("archive");

      if (archiveList) {
        archive.value = JSON.parse(archiveList); // ✅ FIX HERE
      }
    });

    const deleteFromArchive = (id) => {
        archive.value = archive.value.filter(a => a.archiveId != id)
         localStorage.setItem('archive',JSON.stringify(archive.value));
    }

    return { archive , deleteFromArchive};
  }
};
</script>
<style scoped>
div{
     display : flex;
    background-color: aliceblue;
    width : 50%;
    justify-content: space-around;
    align-items: center;
    margin-inline : auto;
    border-radius: 10px;
    margin-top: 20px;
}
button{
    background-color: chartreuse;
    padding : 10px;
    color : white;
    border-radius : 5px;
    border : 0;
}

</style>