<template>
  <div class="course-detail">
    <!-- Header -->
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/learning">Learning Portal</router-link></li>
        <li class="is-active"><a href="#" aria-current="page">{{ courseTitle }}</a></li>
      </ul>
    </nav>

    <div class="columns is-multiline mb-5">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <div>
                <h1 class="title">{{ courseTitle }}</h1>
                <p class="subtitle">{{ courseDescription }}</p>
              </div>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <div class="has-text-centered">
                <p class="heading">Overall Progress</p>
                <progress class="progress is-success" :value="courseProgress" max="100"></progress>
                <p class="help">{{ courseProgress }}%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="columns is-multiline">
      <!-- Sidebar - Course Navigation -->
      <div class="column is-3-desktop is-12-mobile">
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">Course Modules</p>
          </header>
          <div class="card-content p-0">
            <aside class="menu">
              <ul class="menu-list">
                <li v-for="(module, index) in courseModules" :key="module.id">
                  <a 
                    @click="selectModule(index)" 
                    :class="{ 'is-active': selectedModuleIndex === index }"
                  >
                    <span class="icon mr-2">
                      <font-awesome-icon 
                        :icon="moduleIcon(module)" 
                        :class="isModuleComplete(module.id) ? 'has-text-success' : ''"
                      />
                    </span>
                    <span>{{ module.title }}</span>
                  </a>
                  <ul v-if="selectedModuleIndex === index" class="menu-list">
                    <li v-for="lesson in module.lessons" :key="lesson.id">
                      <a 
                        @click="selectLesson(lesson)" 
                        :class="{ 'is-active': currentLesson?.id === lesson.id }"
                      >
                        <span class="icon is-small">
                          <font-awesome-icon :icon="getLessonIcon(lesson.type)" />
                        </span>
                        <span class="is-size-7">{{ lesson.title }}</span>
                      </a>
                    </li>
                  </ul>
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="column is-9-desktop is-12-mobile">
        <!-- Video/Content Area -->
        <div class="card mb-5">
          <div class="card-content">
            <div v-if="currentLesson?.type === 'video'" class="has-text-centered mb-4">
              <div class="video-placeholder">
                <div class="video-icon-container">
                  <font-awesome-icon icon="play-circle" size="4x" class="has-text-white" />
                </div>
                <p class="mt-3 has-text-white">Video: {{ currentLesson.title }}</p>
                <p class="is-size-7 has-text-white">Duration: {{ currentLesson.duration }} minutes</p>
              </div>
            </div>

            <div v-if="currentLesson?.type === 'interactive'" class="interactive-content">
              <div class="content">
                <h3>{{ currentLesson.title }}</h3>
                <p>Interactive learning module - {{ currentLesson.duration }} minutes</p>
                <div class="box has-background-info-light">
                  <p><strong>Interactive Demo:</strong> This module provides hands-on practice with the system.</p>
                </div>
              </div>
            </div>

            <div v-if="currentLesson?.type === 'document'" class="document-content">
              <div class="content">
                <h3>{{ currentLesson.title }}</h3>
                <p>Reading Material - {{ currentLesson.duration }} minutes</p>
                <div class="box">
                  <p>{{ getLessonContent(currentLesson.id) }}</p>
                </div>
              </div>
            </div>

            <div v-if="currentLesson?.type === 'lab'" class="lab-content">
              <div class="content">
                <h3>{{ currentLesson.title }}</h3>
                <p><strong>Hands-on Lab</strong> - {{ currentLesson.duration }} minutes</p>
                <div class="message is-warning">
                  <div class="message-header">
                    <p>Lab Instructions</p>
                  </div>
                  <div class="message-body">
                    <p>Complete the following tasks:</p>
                    <ol>
                      <li v-for="(task, index) in labTasks" :key="index" class="mb-2">
                        <label class="checkbox">
                          <input type="checkbox" v-model="completedLabTasks[index]">
                          {{ task }}
                        </label>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="currentLesson?.type === 'quiz'" class="quiz-content">
              <div class="content" v-if="!showQuizResults">
                <h3>{{ currentLesson.title }}</h3>
                <p class="mb-4">Questions: {{ currentLesson.questions }} | Pass Score: 70%</p>
                
                <div v-for="(question, index) in quizQuestions" :key="index" class="box mb-4">
                  <p class="heading mb-3">{{ index + 1 }}. {{ question.text }}</p>
                  <div class="field">
                    <div v-for="option in question.options" :key="option" class="control mb-2">
                      <label class="radio">
                        <input 
                          type="radio" 
                          :name="`question-${index}`"
                          :value="option"
                          v-model="quizAnswers[index]"
                        >
                        {{ option }}
                      </label>
                    </div>
                  </div>
                </div>

                <button @click="submitQuiz" class="button is-success is-fullwidth">
                  Submit Quiz
                </button>
              </div>

              <div v-else class="has-text-centered">
                <div class="box">
                  <div class="icon mb-3" :class="quizScore >= 70 ? 'has-text-success' : 'has-text-danger'">
                    <font-awesome-icon :icon="quizScore >= 70 ? 'check-circle' : 'times-circle'" size="3x" />
                  </div>
                  <p class="heading is-2">{{ quizScore }}%</p>
                  <p class="subtitle">{{ quizScore >= 70 ? 'Passed!' : 'Try Again' }}</p>
                  <p class="mb-4">You answered {{ quizCorrect }}/{{ currentLesson.questions }} questions correctly.</p>
                  
                  <div class="field is-grouped is-grouped-centered">
                    <div class="control">
                      <button @click="resetQuiz" class="button is-light">
                        Retake Quiz
                      </button>
                    </div>
                    <div v-if="quizScore >= 70" class="control">
                      <button @click="nextLesson" class="button is-success">
                        Next Lesson
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Lesson Controls -->
            <div class="field is-grouped mt-5">
              <div class="control">
                <button 
                  @click="markLessonComplete" 
                  :disabled="!currentLesson"
                  class="button is-success"
                >
                  <span class="icon"><font-awesome-icon icon="check" /></span>
                  <span>Mark as Complete</span>
                </button>
              </div>
              <div class="control">
                <button @click="previousLesson" class="button is-light">
                  Previous
                </button>
              </div>
              <div class="control">
                <button @click="nextLesson" class="button is-light">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Course Info -->
        <div class="card">
          <header class="card-header">
            <p class="card-header-title">Course Information</p>
          </header>
          <div class="card-content">
            <div class="columns is-multiline">
              <div class="column is-6">
                <p class="heading">Total Duration</p>
                <p>{{ courseDuration }} hours</p>
              </div>
              <div class="column is-6">
                <p class="heading">Level</p>
                <p>{{ courseLevel }}</p>
              </div>
              <div class="column is-6">
                <p class="heading">Modules</p>
                <p>{{ courseModules.length }}</p>
              </div>
              <div class="column is-6">
                <p class="heading">Status</p>
                <p>
                  <span v-if="courseProgress === 100" class="tag is-success">Completed</span>
                  <span v-else class="tag is-info">In Progress</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mockAPI } from '@/services/mockAPI'

export default {
  name: 'CourseDetail',
  data() {
    return {
      courseId: null,
      courseTitle: '',
      courseDescription: '',
      courseDuration: 0,
      courseLevel: '',
      courseModules: [],
      courseProgress: 0,
      selectedModuleIndex: 0,
      currentLesson: null,
      completedLessons: [],
      showQuizResults: false,
      quizAnswers: [],
      quizScore: 0,
      quizCorrect: 0,
      completedLabTasks: [],
      labTasks: [
        'Log in to the Kontext EDIC platform',
        'Navigate to the Dashboard',
        'Upload a sample message',
        'Review the validation results'
      ],
      quizQuestions: [
        {
          text: 'What is the primary purpose of COPARN messages?',
          options: ['Cargo declaration', 'Container tracking', 'Arrival notification', 'Discharge order']
        },
        {
          text: 'Which message type is used for container discharge operations?',
          options: ['COPARN', 'COARRI', 'CODECO', 'IFTMIN']
        },
        {
          text: 'What does SLA stand for?',
          options: ['Service Level Agreement', 'System Load Analysis', 'Safety Labor Authorization', 'Shipping Line Association']
        },
        {
          text: 'How can you escalate a delayed message in Kontext?',
          options: ['Through email', 'In the SLA Dashboard', 'By calling support', 'Manual reprocessing only']
        },
        {
          text: 'What is the recommended minimum password length for Kontext accounts?',
          options: ['6 characters', '8 characters', '12 characters', '16 characters']
        }
      ]
    }
  },

  computed: {
    allLessons() {
      return this.courseModules.flatMap(module => module.lessons)
    }
  },

  mounted() {
    this.courseId = this.$route.params.id
    this.loadCourseData()
  },

  methods: {
    async loadCourseData() {
      try {
        const response = await mockAPI.getCourses()
        const course = response.data.find(c => c.id === this.courseId)
        
        if (course) {
          this.courseTitle = course.title
          this.courseDescription = course.description
          this.courseDuration = course.duration
          this.courseLevel = course.level
          this.courseModules = course.modules
          this.courseProgress = this.calculateProgress()
          
          // Select first lesson
          if (this.courseModules.length > 0 && this.courseModules[0].lessons.length > 0) {
            this.selectLesson(this.courseModules[0].lessons[0])
          }
        }
      } catch (error) {
        console.error('Error loading course data:', error)
        this.$store.dispatch('addNotification', {
          type: 'error',
          message: 'Failed to load course data'
        })
      }
    },

    selectModule(index) {
      this.selectedModuleIndex = index
    },

    selectLesson(lesson) {
      this.currentLesson = lesson
      this.showQuizResults = false
      this.quizAnswers = new Array(lesson.questions || 0).fill(null)
      this.completedLabTasks = new Array(this.labTasks.length).fill(false)
    },

    markLessonComplete() {
      if (!this.currentLesson) return
      
      if (!this.completedLessons.includes(this.currentLesson.id)) {
        this.completedLessons.push(this.currentLesson.id)
        this.courseProgress = this.calculateProgress()
        
        this.$store.dispatch('addNotification', {
          type: 'success',
          message: `Lesson "${this.currentLesson.title}" marked as complete!`
        })
      }
    },

    previousLesson() {
      const lessonIndex = this.allLessons.findIndex(l => l.id === this.currentLesson.id)
      if (lessonIndex > 0) {
        this.selectLesson(this.allLessons[lessonIndex - 1])
      }
    },

    nextLesson() {
      const lessonIndex = this.allLessons.findIndex(l => l.id === this.currentLesson.id)
      if (lessonIndex < this.allLessons.length - 1) {
        this.selectLesson(this.allLessons[lessonIndex + 1])
      }
    },

    submitQuiz() {
      let correct = 0
      // Simple grading - in production, use correct answer key
      this.quizAnswers.forEach(answer => {
        if (answer) correct++
      })
      
      this.quizCorrect = correct
      this.quizScore = Math.round((correct / this.quizQuestions.length) * 100)
      this.showQuizResults = true
      
      this.$store.dispatch('lms/submitQuiz', {
        courseId: this.courseId,
        quizId: this.currentLesson.id,
        score: this.quizScore,
        answers: this.quizAnswers
      })
    },

    resetQuiz() {
      this.showQuizResults = false
      this.quizAnswers = new Array(this.currentLesson.questions || 0).fill(null)
    },

    moduleIcon(module) {
      // Return icon based on completion status
      return this.isModuleComplete(module.id) ? 'check-square' : 'folder'
    },

    isModuleComplete(moduleId) {
      const module = this.courseModules.find(m => m.id === moduleId)
      if (!module) return false
      return module.lessons.every(lesson => this.completedLessons.includes(lesson.id))
    },

    getLessonIcon(type) {
      const icons = {
        'video': 'video',
        'interactive': 'play-circle',
        'document': 'file-alt',
        'lab': 'flask',
        'quiz': 'question-circle'
      }
      return icons[type] || 'book'
    },

    getLessonContent(lessonId) {
      const contentMap = {
        'lesson-001-01-01': 'Kontext EDIC 2.0 is a comprehensive EDI processing platform designed for port operations, shipping lines, and logistics companies. It streamlines message handling, validation, and processing across multiple channels.',
        'lesson-001-01-02': 'Key features include: Real-time message processing, Multi-channel ingestion (FTP, API, Email, Database), Visual mapping engine, SLA monitoring and alerts, Comprehensive audit trails, and Role-based access control.',
        'default': 'This lesson provides important information about using the Kontext EDIC platform effectively. Pay close attention to all details and complete the activities to reinforce your learning.'
      }
      return contentMap[lessonId] || contentMap['default']
    },

    calculateProgress() {
      if (this.allLessons.length === 0) return 0
      return Math.round((this.completedLessons.length / this.allLessons.length) * 100)
    }
  }
}
</script>

<style scoped>
.course-detail {
  background-color: #f5f5f5;
  min-height: 100vh;
  padding-bottom: 3rem;
}

.menu-list a:hover {
  background-color: #f5f5f5;
}

.menu-list a.is-active {
  background-color: #e8f4f8;
  border-left: 3px solid #3273dc;
  padding-left: calc(0.75rem - 3px);
}

.video-placeholder {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);
  padding: 4rem 2rem;
  border-radius: 8px;
  border: 2px solid #3273dc;
  min-height: 300px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.video-icon-container {
  width: 120px;
  height: 120px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #3273dc;
}

.icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>
