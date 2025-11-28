<template>
  <div class="configuration-grid">
    <div class="card">
      <header class="card-header">
        <p class="card-header-title">
          <font-awesome-icon icon="table" class="mr-2" />
          {{ tabTitle }} List
        </p>
        <div class="card-header-icon">
          <button 
            v-if="canEdit" 
            class="button is-success is-small"
            @click="$emit('add')"
          >
            <font-awesome-icon icon="plus" class="mr-1" />
            Add New Code
          </button>
          <button 
            v-else
            class="button is-grey is-small is-disabled"
            title="Access restricted – contact Administrator"
          >
            <font-awesome-icon icon="plus" class="mr-1" />
            Add New Code
          </button>
        </div>
      </header>

      <div class="card-content">
        <!-- Search & Filter -->
        <div class="field has-addons mb-4">
          <div class="control is-expanded">
            <input 
              v-model="searchTerm"
              class="input" 
              type="text" 
              placeholder="Search codes, descriptions..."
            >
          </div>
          <div class="control">
            <button class="button" @click="clearSearch">
              <font-awesome-icon icon="times" />
            </button>
          </div>
        </div>

        <!-- Status Filter -->
        <div class="mb-4">
          <label class="checkbox">
            <input v-model="showInactive" type="checkbox">
            Show Inactive
          </label>
        </div>

        <!-- Data Grid -->
        <div class="table-container">
          <table class="table is-fullwidth is-hoverable is-striped">
            <thead>
              <tr>
                <th v-for="col in columns" :key="col.key">
                  {{ col.label }}
                  <span v-if="col.sortable" class="ml-2 is-size-7 has-text-grey">
                    <font-awesome-icon icon="sort" />
                  </span>
                </th>
                <th class="action-column">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr 
                v-for="item in filteredItems" 
                :key="item.id"
                class="clickable-row"
                @click="openDetails(item)"
                :title="`Click to view details, audit, and version history for ${item.code}`"
              >
                <td v-for="col in columns" :key="col.key">
                  <span v-if="col.format === 'date'">
                    {{ formatDate(item[col.key]) }}
                  </span>
                  <span v-else-if="col.key === 'status'">
                    <span class="tag" :class="item.status === 'Active' ? 'is-success' : 'is-warning'">
                      {{ item.status }}
                    </span>
                  </span>
                  <span v-else>{{ item[col.key] }}</span>
                </td>
                <td class="actions-cell">
                  <span class="action-hint">
                    <font-awesome-icon icon="arrow-right" class="mr-1" />
                    Click row to view details
                  </span>
                </td>
              </tr>
              <tr v-if="filteredItems.length === 0">
                <td :colspan="columns.length + 1" class="has-text-centered has-text-grey py-5">
                  <font-awesome-icon icon="inbox" class="mr-2" />
                  No codes found
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Summary -->
        <div class="mt-4 has-text-grey-light is-size-7">
          <p>Showing {{ filteredItems.length }} of {{ items.length }} records</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ConfigurationGrid',
  props: {
    items: {
      type: Array,
      required: true
    },
    columns: {
      type: Array,
      required: true
    },
    configType: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      searchTerm: '',
      showInactive: false,
      hoverItem: null,
      canEdit: true // In real app, check role from store
    }
  },
  computed: {
    tabTitle() {
      const titles = {
        'iso-codes': 'ISO Container Code',
        'port-codes': 'Port Code',
        'currency-codes': 'Currency Code',
        'tax-mappings': 'Tax Mapping'
      }
      return titles[this.configType] || 'Configuration'
    },
    filteredItems() {
      return this.items.filter(item => {
        // Filter by search term
        const searchMatch = !this.searchTerm || 
          Object.values(item).some(val => 
            String(val).toLowerCase().includes(this.searchTerm.toLowerCase())
          )
        
        // Filter by status
        const statusMatch = this.showInactive || item.status === 'Active'
        
        return searchMatch && statusMatch
      })
    }
  },
  methods: {
    formatDate(date) {
      if (!date) return '—'
      return new Date(date).toLocaleString('en-US', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    },
    
    openDetails(item) {
      this.$emit('open-details', { ...item, configType: this.configType })
    },
    
    clearSearch() {
      this.searchTerm = ''
    }
  }
}
</script>

<style scoped lang="scss">
.button.is-success {
  background-color: #082b3f !important;
  border-color: #082b3f !important;
  color: white !important;

  &:hover {
    background-color: #0a3a52 !important;
    border-color: #0a3a52 !important;
  }

  .icon {
    color: white !important;
  }
}

.configuration-grid {
  .table {
    tbody tr.clickable-row {
      cursor: pointer;
      transition: background-color 0.2s ease;

      &:hover {
        background-color: #f0f7ff;
      }

      &:active {
        background-color: #e8f4ff;
      }
    }
  }

  .action-column {
    width: 180px;
    text-align: center;
  }

  .actions-cell {
    text-align: center;
  }

  .action-hint {
    color: #3273dc;
    font-size: 0.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
    white-space: nowrap;
  }

  .button.is-disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
}
</style>
