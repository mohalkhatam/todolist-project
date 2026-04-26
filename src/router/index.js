import { createWebHistory,createRouter } from "vue-router";
import ListView from '../views/ListView.vue';
import ArchiveView from '../views/ArchiveView.vue';

const routes = [
    {
       path : '/',
       name : 'ListView',
       component : ListView
    },
    {
       path : '/archive',
       name : 'ArchiveView',
       component : ArchiveView
    }
];

const router = (createRouter({
    history : createWebHistory(),routes
}));

export default router;