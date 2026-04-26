<template>
    <div id = "adding-container">
      <label for = "#task">Task</label>
      <input type = "text" id = "task" v-model ="taskObj.task">
      <label for = "#time">Time</label>
      <input type = "time" id = "time" v-model ="taskObj.time">
      <label>Date</label>
      <input type = "date" id = "date" v-model = "taskObj.date">
      <label>Status</label>
      <button @click = "createTask">Add Task</button>
    </div>
    <div v-for = "l in list" :key="l.id" class = "list">
        <h3>{{ l.task }}</h3>
        <p>{{ l.time }}</p>
        <p>{{ l.date }}</p>
        <p>{{ l.status }}</p>
        <select v-model = "l.status" @change = "changeStatus(l.id,l.status)">
        <option value = "new">New</option>
        <option value = "progress">In Progress</option>
        <option value = "Completed">Completed</option>
        </select>
        <button @click = "deleteTask(l.id)">delete</button>
        <button @click = "updateTask(l.id)">update</button>
    </div>
     <div class = "UpdateWindow" v-if ="isOpen">
          <div>
          <label>task</label>
          <input type = "text" v-model = "windowInputs.task">
          <label>time</label>
          <input type = "time" v-model = "windowInputs.time">
          </div>
          <div>
          <label>date</label>
          <input type = "date" v-model = "windowInputs.date">
          <label>status</label>
          <input type = "text"  v-model = "windowInputs.status">
         </div>
          <div>
            <button @click = "saveUpdate">ok</button>
            <button  @click = "isOpen = false">cancel</button>
          </div>
          <i class="pi pi-times" id = "cross-icon" @click="isOpen = false"></i>
        </div>
    
    <div class = "wrapper">
        <div id = "errorMessage"   :class = "{show : error}">{{ error }}</div>
    </div>
</template>

<script>
import {ref,onMounted} from "vue"
import 'primeicons/primeicons.css'

export default{
    components :{

    },
    setup(){
      const id = ref(0);
      const archiveId = ref(0);
      const list = ref([]);
      const archive = ref([]);
      const error = ref("");
      const isOpen = ref(false);
      const windowInputs= ref({
        task : "",
        time : null,
        date : null,
        status : "",
        id : null
      });

      const taskObj = ref({
        task : "",
        time : null,
        date : null,
        status : "new"
      });

      onMounted(()=>{
        const savedList = localStorage.getItem('list');
        const savedArchive = localStorage.getItem('archive');
        if(savedList){
            list.value = JSON.parse(savedList);
        }
        if(savedArchive){
            archive.value = JSON.parse(savedArchive);
        }
        if (list.value.length > 0) {
           id.value = Math.max(...list.value.map(item => item.id));
         }
         if(archive.value.length > 0){
            archiveId.value = Math.max(...archive.value.map(a => a.archiveId));
         }
      });

      const createTask = () => {
        const {task , time , date,status} = taskObj.value;
        if(!task || !time ||!date){
            console.log("please fill all feilds");
            error.value = "please fill all inputs ...";
           setTimeout(()=>{
              error.value = "";
           },2000);
           return
        }
        const today = new Date().toISOString().split("T")[0];
        if(date < today){
            error.value = "please enter a future or current date...";
             setTimeout(()=>{
              error.value = "";
              },2000);
            return
        }
         id.value++;
            list.value.push({
                task,time,date,id:id.value,status
            });
            localStorage.setItem('list',JSON.stringify(list.value));
            console.log(list.value);
         taskObj.value = {
            task : "",time : null,date : null,status : "new"
         }
      }



      const deleteTask = (id) => {
        
        const l = list.value.find(i => i.id == id);
        const {time,task,date,status} = l;
        console.log(l);
        archiveId.value +=1;
        archive.value.push({time,task,date,status,archiveId : archiveId.value});
        localStorage.setItem('archive',JSON.stringify(archive.value))
        list.value = list.value.filter(i => i.id != id );
        localStorage.setItem('list',JSON.stringify(list.value));
      }

      const changeStatus = (id,value) => {
         list.value.forEach(li => {
            if (li.id == id){
                li.status = value;
            }
         });
         localStorage.setItem('list',JSON.stringify(list.value));
      }

      const updateTask = (id) => {
        isOpen.value = true;
        let item = list.value.find(i => i.id == id);
        console.log(item)
        windowInputs.value = {
            task : item.task,
            time : item.time,
            date : item.date,
            status : item.status,
            id : item.id
        }
      }

      const saveUpdate = () => {
         let index = list.value.findIndex(i => i.id == windowInputs.value.id);
        list.value[index] = {
            task : windowInputs.value.task,
            time : windowInputs.value.time,
            date : windowInputs.value.date,
            status : windowInputs.value.status,
            id : windowInputs.value.id
        }
        localStorage.setItem('list',JSON.stringify(list.value));
        isOpen.value = false;
        windowInputs.value = {
           task : "",
           time : null,
           date : null,
           status : "",
           id : null
        }
      }
     

      return{createTask,taskObj,error,list,deleteTask,changeStatus,archive,updateTask,isOpen
       , windowInputs,saveUpdate
      };
    }
}
</script>

<style>
#adding-container{
    background: white;
    padding : 20px;
    width : 55%;
    margin: 30px auto;
    border-radius : 10px;
}
#adding-container > *{
    margin-right : 10px;
    padding : 10px;
     border-radius: 5px;
}
label{
    font-size: 20px;
}
#adding-container button{
   border : 0;
   background-color: rebeccapurple;
   color : white;
}
#adding-container button:hover{
    color : maroon;
}
#adding-container input{
    border : 0;
    background-color: aliceblue;
}
select {
    padding : 5px;
    background-color: aquamarine;
    border : 0;
    border-radius: 5px;
    font-size: 18px;
}
#errorMessage.show{
    opacity: 1;
}
#errorMessage {
  opacity: 0;
  background-color : black;
  color : white;
  position : absolute;
  top: 90%;
  
  width : auto;
  padding : 10px;
  border-radius: 5px;
  
}
.list{
    display : flex;
    background-color: aliceblue;
    width : 50%;
    justify-content: space-around;
    align-items: center;
    margin-inline : auto;
    border-radius: 10px;
    margin-top: 20px;
}
.list button,.UpdateWindow button{
    background-color: chartreuse;
    padding : 10px;
    color : white;
    border-radius : 5px;
    border : 0;
    
}
.wrapper{
    width : 100%;
    display: flex;
    justify-content: center;
}
.UpdateWindow{
    position :absolute;
    top : 30%;
    left : 10%;
    display : flex;
    justify-content : center;
    align-items : center;
    width : 40%;
    padding : 30px;
    background-color: aliceblue;
    flex-direction : column;
    border-radius : 10px;
}
.UpdateWindow input , .UpdateWindow button {
    margin : 10px;
    padding : 10px;
}
.UpdateWindow input{
    border-radius: 5px;
    border : 0;
}
#cross-icon{
    background-color: red;
    color : white;
    position :absolute;
    top : 0;
    right : 0;
    padding : 15px;
    font-size: 20px;
    border-top-right-radius: 10px;
}
</style>