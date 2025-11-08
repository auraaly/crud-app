<template>
  <ion-card class="todo-card" :color="getCardColor">
    <ion-card-header>
      <ion-card-title class="card-title">{{ title }}</ion-card-title>
      <ion-card-subtitle v-if="dueDate" class="card-subtitle">
        <ion-icon :icon="calendarOutline" /> {{ formatDate(dueDate) }}
      </ion-card-subtitle>
    </ion-card-header>
    
    <ion-card-content class="card-content">
      <p>{{ description }}</p>
      
      <div v-if="categories.length" class="categories">
        <ion-chip v-for="(category, index) in categories" :key="index" :color="getCategoryColor(category)">
          {{ category }}
        </ion-chip>
      </div>
    </ion-card-content>
    
    <ion-footer class="card-footer">
      <ion-button 
        fill="clear" 
        color="medium"
        @click="$emit('toggle-complete')"
      >
        <ion-icon :icon="completed ? checkmarkCircle : ellipseOutline" slot="start" />
        {{ completed ? 'Selesai' : 'Tandai Selesai' }}
      </ion-button>
      
      <ion-button 
        fill="clear" 
        color="danger"
        @click="$emit('delete-todo')"
      >
        <ion-icon :icon="trashOutline" slot="start" />
        Hapus
      </ion-button>
    </ion-footer>
  </ion-card>
</template>

<script>
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent, 
  IonFooter, 
  IonButton,
  IonIcon,
  IonChip
} from '@ionic/vue';
import { defineComponent } from 'vue';
import { 
  calendarOutline, 
  checkmarkCircle, 
  ellipseOutline, 
  trashOutline 
} from 'ionicons/icons';

export default defineComponent({
  name: 'TodoCard',
  components: {
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonFooter,
    IonButton,
    IonIcon,
    IonChip
  },
  props: {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: ''
    },
    dueDate: {
      type: String,
      default: ''
    },
    completed: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      default: 'medium',
      validator: value => ['low', 'medium', 'high'].includes(value)
    },
    categories: {
      type: Array,
      default: () => []
    }
  },
  emits: ['toggle-complete', 'delete-todo'],
  setup() {
    return {
      calendarOutline,
      checkmarkCircle,
      ellipseOutline,
      trashOutline
    };
  },
  methods: {
    formatDate(dateString) {
      if (!dateString) return '';
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return new Date(dateString).toLocaleDateString('id-ID', options);
    },
    getCategoryColor(category) {
      const colors = ['primary', 'secondary', 'tertiary', 'success', 'warning'];
      const index = category.length % colors.length;
      return colors[index];
    }
  }
});
</script>
