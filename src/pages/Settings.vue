<template>
  <div class="settings-page">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li class="is-active"><router-link to="/settings" aria-current="true">Settings</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">
          <font-awesome-icon icon="cog" class="mr-3" />
          Settings & Administration
        </h1>
        <p class="subtitle">System configuration, user management, RBAC, audit logs, and comprehensive admin controls</p>
      </div>
    </div>

    <!-- Success/Error Notification -->
    <div v-if="notification.show" :class="['notification', notification.type === 'success' ? 'is-success' : 'is-danger']">
      <button class="delete" @click="notification.show = false"></button>
      {{ notification.message }}
    </div>

    <!-- Settings Tabs Navigation -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="tabs is-boxed">
          <ul>
            <li :class="{ 'is-active': activeSettingsTab === 'system' }">
              <a @click="activeSettingsTab = 'system'">
                <span class="icon"><font-awesome-icon icon="sliders-h" /></span>
                <span>System Parameters</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeSettingsTab === 'users' }">
              <a @click="activeSettingsTab = 'users'">
                <span class="icon"><font-awesome-icon icon="users" /></span>
                <span>User Management</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeSettingsTab === 'rbac' }">
              <a @click="activeSettingsTab = 'rbac'">
                <span class="icon"><font-awesome-icon icon="lock" /></span>
                <span>RBAC & Permissions</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeSettingsTab === 'logs' }">
              <a @click="activeSettingsTab = 'logs'">
                <span class="icon"><font-awesome-icon icon="list" /></span>
                <span>System Logs</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeSettingsTab === 'audit' }">
              <a @click="activeSettingsTab = 'audit'">
                <span class="icon"><font-awesome-icon icon="history" /></span>
                <span>Audit Logs</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeSettingsTab === 'reports' }">
              <a @click="activeSettingsTab = 'reports'">
                <span class="icon"><font-awesome-icon icon="chart-bar" /></span>
                <span>Admin Reports</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- TAB 1: SYSTEM PARAMETERS -->
    <div v-if="activeSettingsTab === 'system'">
      <section class="section pt-3">
        <div class="container">
          <div class="columns is-multiline">
            <div class="column is-12">
              <h2 class="title is-5 mb-4">
                <font-awesome-icon icon="sliders-h" class="mr-2" />
                System Configuration Parameters
              </h2>
              <div class="card">
                <div class="card-content">
                  <div class="columns is-multiline">
                    <!-- General Settings -->
                    <div class="column is-6">
                      <div class="box has-background-light">
                        <h3 class="heading mb-3">General Settings</h3>
                        <div class="field">
                          <label class="label">System Name</label>
                          <div class="control has-icons-left">
                            <input class="input" type="text" placeholder="EDIC Westports Demo" v-model="systemSettings.systemName">
                            <span class="icon is-left"><font-awesome-icon icon="edit" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">System Version</label>
                          <div class="control has-icons-left">
                            <input class="input" type="text" placeholder="v2.3.8" v-model="systemSettings.systemVersion" disabled>
                            <span class="icon is-left"><font-awesome-icon icon="tag" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">Environment</label>
                          <div class="control">
                            <div class="select is-fullwidth">
                              <select v-model="systemSettings.environment">
                                <option>Production</option>
                                <option>Staging</option>
                                <option>Development</option>
                              </select>
                            </div>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">Timezone</label>
                          <div class="control">
                            <div class="select is-fullwidth">
                              <select v-model="systemSettings.timezone">
                                <option>UTC</option>
                                <option>EST</option>
                                <option>CST</option>
                                <option>PST</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Performance Settings -->
                    <div class="column is-6">
                      <div class="box has-background-light">
                        <h3 class="heading mb-3">Performance & Limits</h3>
                        <div class="field">
                          <label class="label">Max Concurrent Connections</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.maxConnections" min="1" max="1000">
                            <span class="icon is-left"><font-awesome-icon icon="network-wired" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">Message Queue Size</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.queueSize" min="100">
                            <span class="icon is-left"><font-awesome-icon icon="layer-group" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">Session Timeout (minutes)</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.sessionTimeout" min="5">
                            <span class="icon is-left"><font-awesome-icon icon="hourglass-end" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">Log Retention (days)</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.logRetention" min="1">
                            <span class="icon is-left"><font-awesome-icon icon="calendar" /></span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Security Settings -->
                    <div class="column is-6">
                      <div class="box has-background-light">
                        <h3 class="heading mb-3">Security Settings</h3>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.twoFactorEnabled">
                            <strong class="ml-2">Enable Two-Factor Authentication</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.sslRequired">
                            <strong class="ml-2">Require SSL/TLS Connections</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.ipWhitelistEnabled">
                            <strong class="ml-2">Enable IP Whitelist</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.auditLoggingEnabled">
                            <strong class="ml-2">Enable Comprehensive Audit Logging</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="label mt-3">Password Policy</label>
                          <div class="control">
                            <div class="select is-fullwidth">
                              <select v-model="systemSettings.passwordPolicy">
                                <option>Standard (8+ chars)</option>
                                <option>Enhanced (12+ chars, mixed)</option>
                                <option>Strict (16+ chars, complex)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- API Settings -->
                    <div class="column is-6">
                      <div class="box has-background-light">
                        <h3 class="heading mb-3">API & Integration</h3>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.restApiEnabled">
                            <strong class="ml-2">Enable REST API</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="checkbox">
                            <input type="checkbox" v-model="systemSettings.webhooksEnabled">
                            <strong class="ml-2">Enable Webhooks</strong>
                          </label>
                        </div>
                        <div class="field">
                          <label class="label">API Rate Limit (requests/min)</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.apiRateLimit">
                            <span class="icon is-left"><font-awesome-icon icon="tachometer-alt" /></span>
                          </div>
                        </div>
                        <div class="field">
                          <label class="label">API Timeout (seconds)</label>
                          <div class="control has-icons-left">
                            <input class="input" type="number" v-model.number="systemSettings.apiTimeout">
                            <span class="icon is-left"><font-awesome-icon icon="stopwatch" /></span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="mt-5">
                    <button class="button mr-2" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="saveSystemSettings">
                      <span class="icon"><font-awesome-icon icon="save" /></span>
                      <span>Save Settings</span>
                    </button>
                    <button class="button" style="background-color: #0a3a52; border-color: #0a3a52; color: white;" @click="resetSystemSettings">
                      <span class="icon"><font-awesome-icon icon="sync" /></span>
                      <span>Reset to Defaults</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 2: USER MANAGEMENT -->
    <div v-if="activeSettingsTab === 'users'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="users" class="mr-2" />
            User Management
          </h2>
          
          <div class="mb-4">
            <button class="button" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="openAddUserModal">
              <span class="icon"><font-awesome-icon icon="user-plus" /></span>
              <span>Add New User</span>
            </button>
          </div>

          <div class="card">
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-striped is-hoverable">
                  <thead>
                    <tr>
                      <th>Username</th>
                      <th>Full Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Last Login</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="user in userList" :key="user.id">
                      <td><strong>{{ user.username }}</strong></td>
                      <td>{{ user.fullName }}</td>
                      <td>{{ user.email }}</td>
                      <td>
                        <span class="tag" :class="getRoleTagClass(user.role)">
                          {{ user.role }}
                        </span>
                      </td>
                      <td>
                        <span class="tag" :class="user.active ? 'is-success' : 'is-danger'">
                          {{ user.active ? 'Active' : 'Inactive' }}
                        </span>
                      </td>
                      <td><small>{{ user.lastLogin }}</small></td>
                      <td>
                        <div class="buttons are-small">
                          <button class="button is-info is-light" @click="editUser(user)">
                            <font-awesome-icon icon="edit" />
                          </button>
                          <button class="button is-danger is-light" @click="deleteUser(user)">
                            <font-awesome-icon icon="trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 3: RBAC & PERMISSIONS -->
    <div v-if="activeSettingsTab === 'rbac'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="lock" class="mr-2" />
            Role-Based Access Control (RBAC) & Permissions
          </h2>

          <!-- Role Management -->
          <div class="columns is-multiline">
            <div class="column is-12">
              <div class="card mb-5">
                <header class="card-header" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
                  <p class="card-header-title has-text-white">
                    <font-awesome-icon icon="user-tie" class="mr-2" />
                    Role Management
                  </p>
                </header>
                <div class="card-content">
                  <button class="button mb-4" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="openCreateRoleModal">
                    <span class="icon"><font-awesome-icon icon="plus-circle" /></span>
                    <span>Create New Role</span>
                  </button>

                  <div class="columns is-multiline">
                    <div class="column is-4" v-for="role in rolesList" :key="role.id">
                      <div class="box role-card" :class="'has-background-' + role.color">
                        <p class="heading has-text-white">{{ role.name }}</p>
                        <p class="subtitle is-6 has-text-white-bis">{{ role.users }} users</p>
                        <p class="help has-text-white-bis mb-3">{{ role.description }}</p>
                        <div class="buttons are-small">
                          <button class="button is-small is-light" @click="editRole(role)">Edit</button>
                          <button class="button is-small is-light is-danger" @click="deleteRole(role)">Delete</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Permission Matrix -->
          <div class="columns is-multiline">
            <div class="column is-12">
              <div class="card">
                <header class="card-header" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
                  <p class="card-header-title has-text-white">
                    <font-awesome-icon icon="th" class="mr-2" />
                    Permission Matrix by Role
                  </p>
                </header>
                <div class="card-content">
                  <div class="table-container">
                    <table class="table is-fullwidth is-striped is-bordered permission-matrix">
                      <thead>
                        <tr class="has-background-light">
                          <th style="width: 20%;">Permission</th>
                          <th style="width: 16%;" class="has-text-centered">Admin</th>
                          <th style="width: 16%;" class="has-text-centered">Manager</th>
                          <th style="width: 16%;" class="has-text-centered">Operator</th>
                          <th style="width: 16%;" class="has-text-centered">Viewer</th>
                          <th style="width: 16%;" class="has-text-centered">Guest</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr v-for="perm in permissionMatrix" :key="perm.id">
                          <td>
                            <strong>{{ perm.name }}</strong>
                            <br>
                            <small class="has-text-grey">{{ perm.description }}</small>
                          </td>
                          <td class="has-text-centered">
                            <span class="tag is-success" v-if="perm.admin">✓ Allow</span>
                            <span class="tag is-light" v-else>✗ Deny</span>
                          </td>
                          <td class="has-text-centered">
                            <span class="tag is-success" v-if="perm.manager">✓ Allow</span>
                            <span class="tag is-light" v-else>✗ Deny</span>
                          </td>
                          <td class="has-text-centered">
                            <span class="tag is-info" v-if="perm.operator">✓ Limited</span>
                            <span class="tag is-light" v-else>✗ Deny</span>
                          </td>
                          <td class="has-text-centered">
                            <span class="tag is-warning" v-if="perm.viewer">✓ Read-Only</span>
                            <span class="tag is-light" v-else>✗ Deny</span>
                          </td>
                          <td class="has-text-centered">
                            <span class="tag is-light">✗ Deny</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div class="mt-4">
                    <p class="mb-3"><strong>Legend:</strong></p>
                    <ul style="margin-left: 1.5rem;">
                      <li><span class="tag is-success">✓ Allow</span> - Full access to resource</li>
                      <li><span class="tag is-info">✓ Limited</span> - Restricted access with conditions</li>
                      <li><span class="tag is-warning">✓ Read-Only</span> - View-only permissions</li>
                      <li><span class="tag is-light">✗ Deny</span> - No access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Resource-Based Permissions -->
          <div class="columns is-multiline mt-4">
            <div class="column is-12">
              <div class="card">
                <header class="card-header" style="background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);">
                  <p class="card-header-title has-text-white">
                    <font-awesome-icon icon="key" class="mr-2" />
                    Resource & Data Permissions
                  </p>
                </header>
                <div class="card-content">
                  <div class="columns is-multiline">
                    <div class="column is-6" v-for="resource in resourcePermissions" :key="resource.id">
                      <div class="box">
                        <p class="heading mb-2">{{ resource.name }}</p>
                        <p class="subtitle is-7 has-text-grey mb-3">{{ resource.description }}</p>
                        <div class="permission-controls">
                          <label class="checkbox mb-2">
                            <input type="checkbox" checked>
                            <span class="ml-2">Create</span>
                          </label>
                          <label class="checkbox mb-2">
                            <input type="checkbox" checked>
                            <span class="ml-2">Read</span>
                          </label>
                          <label class="checkbox mb-2">
                            <input type="checkbox">
                            <span class="ml-2">Update</span>
                          </label>
                          <label class="checkbox mb-2">
                            <input type="checkbox">
                            <span class="ml-2">Delete</span>
                          </label>
                          <label class="checkbox">
                            <input type="checkbox">
                            <span class="ml-2">Export</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="mt-5">
            <button class="button mr-2" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="saveRBACConfiguration">
              <span class="icon"><font-awesome-icon icon="save" /></span>
              <span>Save RBAC Configuration</span>
            </button>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 4: SYSTEM LOGS -->
    <div v-if="activeSettingsTab === 'logs'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="list" class="mr-2" />
            System Logs
          </h2>

          <div class="mb-4">
            <div class="columns">
              <div class="column is-3">
                <div class="field">
                  <label class="label">Log Level</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="logFilters.level">
                        <option>All Levels</option>
                        <option>ERROR</option>
                        <option>WARNING</option>
                        <option>INFO</option>
                        <option>DEBUG</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">Component</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="logFilters.component">
                        <option>All Components</option>
                        <option>API Server</option>
                        <option>Message Queue</option>
                        <option>Database</option>
                        <option>Authentication</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">Date Range</label>
                  <div class="control">
                    <input class="input" type="date" v-model="logFilters.startDate">
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">&nbsp;</label>
                  <button class="button is-fullwidth" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="searchSystemLogs">
                    <span class="icon"><font-awesome-icon icon="search" /></span>
                    <span>Search Logs</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-striped is-hoverable">
                  <thead>
                    <tr>
                      <th>Timestamp</th>
                      <th>Level</th>
                      <th>Component</th>
                      <th>Message</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="log in systemLogs" :key="log.id" :class="getLogRowClass(log.level)">
                      <td><small>{{ log.timestamp }}</small></td>
                      <td>
                        <span class="tag" :class="'is-' + log.levelClass">
                          {{ log.level }}
                        </span>
                      </td>
                      <td><strong>{{ log.component }}</strong></td>
                      <td>{{ log.message }}</td>
                      <td>
                        <button class="button is-small is-light">
                          <font-awesome-icon icon="expand" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 5: AUDIT LOGS -->
    <div v-if="activeSettingsTab === 'audit'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="history" class="mr-2" />
            Audit Logs & Change History
          </h2>

          <div class="mb-4">
            <div class="columns">
              <div class="column is-3">
                <div class="field">
                  <label class="label">User</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="auditFilters.user">
                        <option>All Users</option>
                        <option>admin</option>
                        <option>john.doe</option>
                        <option>jane.smith</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">Action</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="auditFilters.action">
                        <option>All Actions</option>
                        <option>CREATE</option>
                        <option>UPDATE</option>
                        <option>DELETE</option>
                        <option>LOGIN</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">Resource Type</label>
                  <div class="control">
                    <div class="select is-fullwidth">
                      <select v-model="auditFilters.resourceType">
                        <option>All Resources</option>
                        <option>User Account</option>
                        <option>Partner</option>
                        <option>Message</option>
                        <option>System Config</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <div class="column is-3">
                <div class="field">
                  <label class="label">&nbsp;</label>
                  <button class="button is-fullwidth" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="searchAuditLogs">
                    <span class="icon"><font-awesome-icon icon="search" /></span>
                    <span>Search Audit</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-content">
              <div class="table-container">
                <table class="table is-fullwidth is-striped is-hoverable">
                  <thead>
                    <tr>
                      <th>Timestamp</th>
                      <th>User</th>
                      <th>Action</th>
                      <th>Resource Type</th>
                      <th>Resource ID</th>
                      <th>Status</th>
                      <th>IP Address</th>
                      <th>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="audit in auditLogs" :key="audit.id">
                      <td><small>{{ audit.timestamp }}</small></td>
                      <td><strong>{{ audit.user }}</strong></td>
                      <td>
                        <span class="tag" :class="'is-' + getAuditActionClass(audit.action)">
                          {{ audit.action }}
                        </span>
                      </td>
                      <td>{{ audit.resourceType }}</td>
                      <td><code>{{ audit.resourceId }}</code></td>
                      <td>
                        <span class="tag" :class="audit.status === 'Success' ? 'is-success' : 'is-danger'">
                          {{ audit.status }}
                        </span>
                      </td>
                      <td><small>{{ audit.ipAddress }}</small></td>
                      <td>
                        <button class="button is-small is-light">
                          <font-awesome-icon icon="eye" />
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- TAB 6: ADMIN REPORTS -->
    <div v-if="activeSettingsTab === 'reports'">
      <section class="section pt-3">
        <div class="container">
          <h2 class="title is-5 mb-4">
            <font-awesome-icon icon="chart-bar" class="mr-2" />
            Admin Reports & Analytics
          </h2>

          <!-- Report Cards -->
          <div class="columns is-multiline mb-5">
            <div class="column is-3" v-for="report in adminReports" :key="report.id">
              <div class="card">
                <div class="card-content">
                  <p class="heading">{{ report.name }}</p>
                  <p class="title is-6 mb-3">{{ report.value }}</p>
                  <p class="subtitle is-7 has-text-grey">{{ report.description }}</p>
                  <div class="mt-3">
                    <button class="button is-small is-fullwidth" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="downloadReport(report)">
                      <font-awesome-icon icon="file-download" class="mr-1" />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- System Health Dashboard -->
          <div class="card mb-5">
            <header class="card-header" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
              <p class="card-header-title has-text-white">
                <font-awesome-icon icon="heartbeat" class="mr-2" />
                System Health Overview
              </p>
            </header>
            <div class="card-content">
              <div class="columns is-multiline">
                <div class="column is-3">
                  <div class="box has-background-success has-text-white">
                    <p class="heading has-text-white">API Uptime</p>
                    <p class="title has-text-white">99.95%</p>
                    <progress class="progress is-success" value="99.95" max="100"></progress>
                  </div>
                </div>
                <div class="column is-3">
                  <div class="box has-background-info has-text-white">
                    <p class="heading has-text-white">Database Health</p>
                    <p class="title has-text-white">Optimal</p>
                    <small class="has-text-white-bis">Connection Pool: 45/100</small>
                  </div>
                </div>
                <div class="column is-3">
                  <div class="box has-background-warning has-text-white">
                    <p class="heading has-text-white">Avg Response Time</p>
                    <p class="title has-text-white">245ms</p>
                    <small class="has-text-white-bis">Within SLA threshold</small>
                  </div>
                </div>
                <div class="column is-3">
                  <div class="box has-background-info has-text-white">
                    <p class="heading has-text-white">Active Sessions</p>
                    <p class="title has-text-white">23</p>
                    <small class="has-text-white-bis">Peak: 58/day</small>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Detailed Reports -->
          <div class="columns is-multiline">
            <div class="column is-6">
              <div class="card">
                <header class="card-header has-background-light">
                  <p class="card-header-title">User Activity Report</p>
                </header>
                <div class="card-content">
                  <table class="table is-fullwidth is-narrow">
                    <tbody>
                      <tr>
                        <td>Total Users</td>
                        <td><strong>48</strong></td>
                      </tr>
                      <tr>
                        <td>Active This Month</td>
                        <td><strong>42</strong></td>
                      </tr>
                      <tr>
                        <td>New Users (7d)</td>
                        <td><strong>3</strong></td>
                      </tr>
                      <tr>
                        <td>Inactive (30d+)</td>
                        <td><strong>6</strong></td>
                      </tr>
                      <tr>
                        <td>Failed Login Attempts</td>
                        <td><strong>12</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div class="column is-6">
              <div class="card">
                <header class="card-header has-background-light">
                  <p class="card-header-title">System Performance</p>
                </header>
                <div class="card-content">
                  <table class="table is-fullwidth is-narrow">
                    <tbody>
                      <tr>
                        <td>Requests (24h)</td>
                        <td><strong>142,587</strong></td>
                      </tr>
                      <tr>
                        <td>Avg Response Time</td>
                        <td><strong>245ms</strong></td>
                      </tr>
                      <tr>
                        <td>Error Rate</td>
                        <td><strong>0.23%</strong></td>
                      </tr>
                      <tr>
                        <td>Disk Usage</td>
                        <td><strong>623GB / 1TB</strong></td>
                      </tr>
                      <tr>
                        <td>Memory Usage</td>
                        <td><strong>18.5GB / 32GB</strong></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>

    <!-- MODALS -->
    <!-- Add User Modal -->
    <div :class="['modal', { 'is-active': modals.addUser }]">
      <div class="modal-background" @click="modals.addUser = false"></div>
      <div class="modal-card">
        <header class="modal-card-head" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
          <p class="modal-card-title has-text-white">Add New User</p>
          <button class="delete" aria-label="close" @click="modals.addUser = false"></button>
        </header>
        <section class="modal-card-body">
          <div class="field">
            <label class="label">Username</label>
            <div class="control has-icons-left">
              <input class="input" type="text" placeholder="john.doe" v-model="newUserForm.username">
              <span class="icon is-left"><font-awesome-icon icon="user" /></span>
            </div>
          </div>
          <div class="field">
            <label class="label">Full Name</label>
            <div class="control">
              <input class="input" type="text" placeholder="John Doe" v-model="newUserForm.fullName">
            </div>
          </div>
          <div class="field">
            <label class="label">Email</label>
            <div class="control has-icons-left">
              <input class="input" type="email" placeholder="john@westports.com" v-model="newUserForm.email">
              <span class="icon is-left"><font-awesome-icon icon="envelope" /></span>
            </div>
          </div>
          <div class="field">
            <label class="label">Role</label>
            <div class="control">
              <div class="select is-fullwidth">
                <select v-model="newUserForm.role">
                  <option>Admin</option>
                  <option>Manager</option>
                  <option>Operator</option>
                  <option>Viewer</option>
                </select>
              </div>
            </div>
          </div>
          <div class="field">
            <label class="label">Password</label>
            <div class="control has-icons-left">
              <input class="input" type="password" placeholder="••••••••" v-model="newUserForm.password">
              <span class="icon is-left"><font-awesome-icon icon="lock" /></span>
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="modals.addUser = false">Cancel</button>
          <button class="button" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="saveNewUser">
            <span class="icon"><font-awesome-icon icon="save" /></span>
            <span>Create User</span>
          </button>
        </footer>
      </div>
    </div>

    <!-- Edit Role Modal -->
    <div :class="['modal', { 'is-active': modals.editRole }]">
      <div class="modal-background" @click="modals.editRole = false"></div>
      <div class="modal-card">
        <header class="modal-card-head" style="background: linear-gradient(135deg, #0a3a52 0%, #082b3f 100%);">
          <p class="modal-card-title has-text-white">Edit Role</p>
          <button class="delete" aria-label="close" @click="modals.editRole = false"></button>
        </header>
        <section class="modal-card-body" v-if="selectedRole">
          <div class="field">
            <label class="label">Role Name</label>
            <div class="control">
              <input class="input" type="text" v-model="selectedRole.name">
            </div>
          </div>
          <div class="field">
            <label class="label">Description</label>
            <div class="control">
              <textarea class="textarea" v-model="selectedRole.description"></textarea>
            </div>
          </div>
          <div class="field">
            <label class="label">Color</label>
            <div class="control">
              <div class="select is-fullwidth">
                <select v-model="selectedRole.color">
                  <option value="primary">Primary (Blue)</option>
                  <option value="dark-blue">Dark Blue</option>
                  <option value="success">Success (Green)</option>
                  <option value="warning">Warning (Orange)</option>
                  <option value="danger">Danger (Red)</option>
                  <option value="black">Black</option>
                </select>
              </div>
            </div>
          </div>
          <div class="message is-info">
            <div class="message-body">
              <strong>Users assigned to this role:</strong> {{ selectedRole.users }}
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="modals.editRole = false">Cancel</button>
          <button class="button" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="saveEditedRole">
            <span class="icon"><font-awesome-icon icon="save" /></span>
            <span>Save Changes</span>
          </button>
        </footer>
      </div>
    </div>

    <!-- Create Role Modal -->
    <div :class="['modal', { 'is-active': modals.createRole }]">
      <div class="modal-background" @click="modals.createRole = false"></div>
      <div class="modal-card">
        <header class="modal-card-head" style="background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%);">
          <p class="modal-card-title has-text-white">Create New Role</p>
          <button class="delete" aria-label="close" @click="modals.createRole = false"></button>
        </header>
        <section class="modal-card-body">
          <div class="field">
            <label class="label">Role Name</label>
            <div class="control has-icons-left">
              <input class="input" type="text" placeholder="Custom Operator" v-model="newRoleForm.name">
              <span class="icon is-left"><font-awesome-icon icon="user-tie" /></span>
            </div>
          </div>
          <div class="field">
            <label class="label">Description</label>
            <div class="control">
              <textarea class="textarea" placeholder="Brief description of role responsibilities..." v-model="newRoleForm.description"></textarea>
            </div>
          </div>
          <div class="field">
            <label class="label">Role Color</label>
            <div class="control">
              <div class="select is-fullwidth">
                <select v-model="newRoleForm.color">
                  <option value="primary">Primary (Blue)</option>
                  <option value="dark-blue">Dark Blue</option>
                  <option value="success">Success (Green)</option>
                  <option value="warning">Warning (Orange)</option>
                  <option value="danger">Danger (Red)</option>
                  <option value="black">Black</option>
                </select>
              </div>
            </div>
          </div>
          <div class="message is-light">
            <div class="message-body">
              <strong>Note:</strong> Default permissions will be set during role creation. You can modify them afterward in the permission matrix.
            </div>
          </div>
        </section>
        <footer class="modal-card-foot">
          <button class="button" @click="modals.createRole = false">Cancel</button>
          <button class="button" style="background-color: #082b3f; border-color: #082b3f; color: white;" @click="saveNewRole">
            <span class="icon"><font-awesome-icon icon="plus-circle" /></span>
            <span>Create Role</span>
          </button>
        </footer>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Settings',
  data() {
    return {
      activeSettingsTab: 'system',
      
      // Notification
      notification: {
        show: false,
        message: '',
        type: 'success' // 'success' or 'danger'
      },
      
      // Modal States
      modals: {
        addUser: false,
        editUser: false,
        createRole: false,
        editRole: false
      },
      
      // Modal Form Data
      selectedUser: null,
      selectedRole: null,
      newUserForm: {
        username: '',
        fullName: '',
        email: '',
        role: 'Operator',
        password: ''
      },
      
      newRoleForm: {
        name: '',
        description: '',
        color: 'info'
      },
      
      // System Parameters
      systemSettings: {
        systemName: 'EDIC Westports Demo',
        systemVersion: 'v2.3.8',
        environment: 'Production',
        timezone: 'UTC',
        maxConnections: 500,
        queueSize: 5000,
        sessionTimeout: 30,
        logRetention: 90,
        twoFactorEnabled: true,
        sslRequired: true,
        ipWhitelistEnabled: false,
        auditLoggingEnabled: true,
        passwordPolicy: 'Enhanced (12+ chars, mixed)',
        restApiEnabled: true,
        webhooksEnabled: true,
        apiRateLimit: 1000,
        apiTimeout: 30
      },
      
      // User Management
      userList: [
        { id: 1, username: 'admin', fullName: 'Administrator', email: 'admin@westports.com', role: 'Admin', active: true, lastLogin: '2025-11-27 14:32:15' },
        { id: 2, username: 'john.doe', fullName: 'John Doe', email: 'john@westports.com', role: 'Manager', active: true, lastLogin: '2025-11-27 09:15:42' },
        { id: 3, username: 'jane.smith', fullName: 'Jane Smith', email: 'jane@westports.com', role: 'Operator', active: true, lastLogin: '2025-11-26 16:45:30' },
        { id: 4, username: 'bob.wilson', fullName: 'Bob Wilson', email: 'bob@westports.com', role: 'Viewer', active: false, lastLogin: '2025-11-20 11:22:10' },
        { id: 5, username: 'alice.brown', fullName: 'Alice Brown', email: 'alice@westports.com', role: 'Operator', active: true, lastLogin: '2025-11-27 10:05:22' }
      ],
      
      // RBAC
      rolesList: [
        { id: 1, name: 'Administrator', description: 'Full system access with all permissions', users: 2, color: 'danger' },
        { id: 2, name: 'Manager', description: 'Manage users and configurations with oversight', users: 5, color: 'warning' },
        { id: 3, name: 'Operator', description: 'Standard operational access', users: 18, color: 'dark-blue' },
        { id: 4, name: 'Viewer', description: 'Read-only access to reports and data', users: 12, color: 'black' },
        { id: 5, name: 'Guest', description: 'Temporary guest access with minimal permissions', users: 3, color: 'grey' }
      ],
      
      permissionMatrix: [
        { id: 1, name: 'View Dashboard', description: 'Access to analytics dashboard', admin: true, manager: true, operator: true, viewer: true, guest: false },
        { id: 2, name: 'Manage Users', description: 'Create, edit, and delete user accounts', admin: true, manager: true, operator: false, viewer: false, guest: false },
        { id: 3, name: 'View Logs', description: 'Access system and audit logs', admin: true, manager: true, operator: true, viewer: true, guest: false },
        { id: 4, name: 'Edit System Config', description: 'Modify system parameters', admin: true, manager: false, operator: false, viewer: false, guest: false },
        { id: 5, name: 'Manage Partners', description: 'Add and configure partners', admin: true, manager: true, operator: true, viewer: false, guest: false },
        { id: 6, name: 'Process Messages', description: 'Send and receive EDI messages', admin: true, manager: true, operator: true, viewer: false, guest: false },
        { id: 7, name: 'Export Data', description: 'Export reports and message data', admin: true, manager: true, operator: true, viewer: true, guest: false },
        { id: 8, name: 'Delete Data', description: 'Permanently delete records', admin: true, manager: true, operator: false, viewer: false, guest: false },
        { id: 9, name: 'Manage RBAC', description: 'Create and modify roles and permissions', admin: true, manager: false, operator: false, viewer: false, guest: false },
        { id: 10, name: 'View Audit Logs', description: 'Access full audit trail', admin: true, manager: true, operator: false, viewer: false, guest: false }
      ],
      
      resourcePermissions: [
        { id: 1, name: 'Messages', description: 'EDI message processing and handling' },
        { id: 2, name: 'Partners', description: 'Partner onboarding and management' },
        { id: 3, name: 'Reports', description: 'System reports and analytics' },
        { id: 4, name: 'Users', description: 'User account management' },
        { id: 5, name: 'Configurations', description: 'System configuration settings' },
        { id: 6, name: 'Audit', description: 'Audit trail and logging' }
      ],
      
      // System Logs
      logFilters: {
        level: 'All Levels',
        component: 'All Components',
        startDate: '2025-11-27'
      },
      
      systemLogs: [
        { id: 1, timestamp: '2025-11-27 14:45:23', level: 'INFO', levelClass: 'info', component: 'API Server', message: 'User admin logged in successfully' },
        { id: 2, timestamp: '2025-11-27 14:35:12', level: 'WARNING', levelClass: 'warning', component: 'Message Queue', message: 'Queue size approaching 95% capacity' },
        { id: 3, timestamp: '2025-11-27 14:22:45', level: 'ERROR', levelClass: 'danger', component: 'Database', message: 'Connection timeout to slave node' },
        { id: 4, timestamp: '2025-11-27 14:15:33', level: 'INFO', levelClass: 'info', component: 'API Server', message: 'Scheduled backup completed successfully' },
        { id: 5, timestamp: '2025-11-27 14:01:22', level: 'DEBUG', levelClass: 'light', component: 'Authentication', message: 'JWT token validation passed for user john.doe' }
      ],
      
      // Audit Logs
      auditFilters: {
        user: 'All Users',
        action: 'All Actions',
        resourceType: 'All Resources'
      },
      
      auditLogs: [
        { id: 1, timestamp: '2025-11-27 14:45:15', user: 'admin', action: 'LOGIN', resourceType: 'User Account', resourceId: 'USR-001', status: 'Success', ipAddress: '192.168.1.100' },
        { id: 2, timestamp: '2025-11-27 14:32:48', user: 'john.doe', action: 'UPDATE', resourceType: 'Partner', resourceId: 'PAR-0042', status: 'Success', ipAddress: '192.168.1.105' },
        { id: 3, timestamp: '2025-11-27 14:15:22', user: 'admin', action: 'CREATE', resourceType: 'User Account', resourceId: 'USR-048', status: 'Success', ipAddress: '192.168.1.100' },
        { id: 4, timestamp: '2025-11-27 13:55:10', user: 'jane.smith', action: 'DELETE', resourceType: 'Message', resourceId: 'MSG-1847', status: 'Success', ipAddress: '192.168.1.112' },
        { id: 5, timestamp: '2025-11-27 13:42:33', user: 'admin', action: 'UPDATE', resourceType: 'System Config', resourceId: 'CONFIG-001', status: 'Success', ipAddress: '192.168.1.100' }
      ],
      
      // Admin Reports
      adminReports: [
        { id: 1, name: 'User Activity Report', value: '485', description: 'Activities in last 7 days', unit: 'actions' },
        { id: 2, name: 'System Uptime', value: '99.95%', description: 'Average uptime this month', unit: 'percentage' },
        { id: 3, name: 'Error Count', value: '34', description: 'Errors in last 24 hours', unit: 'errors' },
        { id: 4, name: 'Login Attempts', value: '1,247', description: 'Total logins this month', unit: 'logins' }
      ]
    }
  },
  methods: {
    // Notification Helper
    showNotification(message, type = 'success') {
      this.notification.message = message
      this.notification.type = type
      this.notification.show = true
      setTimeout(() => {
        this.notification.show = false
      }, 3000)
    },
    
    // System Settings Methods
    saveSystemSettings() {
      this.showNotification('System settings saved successfully!', 'success')
      console.log('System Settings:', this.systemSettings)
    },
    
    resetSystemSettings() {
      this.systemSettings = {
        systemName: 'EDIC Westports Demo',
        systemVersion: 'v2.3.8',
        environment: 'Production',
        timezone: 'UTC',
        maxConnections: 500,
        queueSize: 5000,
        sessionTimeout: 30,
        logRetention: 90,
        twoFactorEnabled: true,
        sslRequired: true,
        ipWhitelistEnabled: false,
        auditLoggingEnabled: true,
        passwordPolicy: 'Enhanced (12+ chars, mixed)',
        restApiEnabled: true,
        webhooksEnabled: true,
        apiRateLimit: 1000,
        apiTimeout: 30
      }
      this.showNotification('System settings reset to defaults', 'success')
    },
    
    // User Management Methods
    openAddUserModal() {
      this.modals.addUser = true
      this.newUserForm = {
        username: '',
        fullName: '',
        email: '',
        role: 'Operator',
        password: ''
      }
    },
    
    editUser(user) {
      this.selectedUser = user
      this.modals.editUser = true
    },
    
    deleteUser(user) {
      if (confirm(`Are you sure you want to delete user "${user.username}"?`)) {
        this.userList = this.userList.filter(u => u.id !== user.id)
        this.showNotification(`User "${user.username}" deleted successfully`, 'success')
      }
    },
    
    saveNewUser() {
      if (!this.newUserForm.username || !this.newUserForm.email) {
        this.showNotification('Username and email are required', 'danger')
        return
      }
      const newId = Math.max(...this.userList.map(u => u.id)) + 1
      this.userList.push({
        id: newId,
        username: this.newUserForm.username,
        fullName: this.newUserForm.fullName,
        email: this.newUserForm.email,
        role: this.newUserForm.role,
        active: true,
        lastLogin: 'Never'
      })
      this.showNotification(`User "${this.newUserForm.username}" created successfully`, 'success')
      this.modals.addUser = false
    },
    
    // RBAC Methods
    openCreateRoleModal() {
      this.modals.createRole = true
      this.newRoleForm = {
        name: '',
        description: '',
        color: 'info'
      }
    },
    
    editRole(role) {
      this.selectedRole = JSON.parse(JSON.stringify(role))
      this.modals.editRole = true
    },
    
    deleteRole(role) {
      if (role.name === 'Administrator' || role.name === 'Operator') {
        this.showNotification('System roles cannot be deleted', 'danger')
        return
      }
      if (confirm(`Are you sure you want to delete role "${role.name}"?`)) {
        this.rolesList = this.rolesList.filter(r => r.id !== role.id)
        this.showNotification(`Role "${role.name}" deleted successfully`, 'success')
      }
    },
    
    saveNewRole() {
      if (!this.newRoleForm.name || !this.newRoleForm.description) {
        this.showNotification('Role name and description are required', 'danger')
        return
      }
      const newId = Math.max(...this.rolesList.map(r => r.id)) + 1
      this.rolesList.push({
        id: newId,
        name: this.newRoleForm.name,
        description: this.newRoleForm.description,
        users: 0,
        color: this.newRoleForm.color
      })
      this.showNotification(`Role "${this.newRoleForm.name}" created successfully`, 'success')
      this.modals.createRole = false
    },
    
    saveEditedRole() {
      if (!this.selectedRole.name || !this.selectedRole.description) {
        this.showNotification('Role name and description are required', 'danger')
        return
      }
      const roleIndex = this.rolesList.findIndex(r => r.id === this.selectedRole.id)
      if (roleIndex >= 0) {
        this.rolesList[roleIndex] = this.selectedRole
        this.showNotification(`Role "${this.selectedRole.name}" updated successfully`, 'success')
        this.modals.editRole = false
      }
    },
    
    saveRBACConfiguration() {
      this.showNotification('RBAC configuration saved successfully!', 'success')
      console.log('Permission Matrix:', this.permissionMatrix)
    },
    
    // Logs Methods
    searchSystemLogs() {
      this.showNotification(`Searching logs - Level: ${this.logFilters.level}, Component: ${this.logFilters.component}`, 'success')
      console.log('Log Filters:', this.logFilters)
    },
    
    // Audit Methods
    searchAuditLogs() {
      this.showNotification(`Searching audit logs - User: ${this.auditFilters.user}, Action: ${this.auditFilters.action}`, 'success')
      console.log('Audit Filters:', this.auditFilters)
    },
    
    // Reports Methods
    downloadReport(report) {
      this.showNotification(`Downloading ${report.name}...`, 'success')
      console.log('Downloaded Report:', report)
    },
    
    // Helper Methods
    getRoleTagClass(role) {
      const classes = {
        'Admin': 'is-danger',
        'Manager': 'is-warning',
        'Operator': 'is-info',
        'Viewer': 'is-light'
      }
      return classes[role] || 'is-light'
    },
    
    getLogRowClass(level) {
      const classes = {
        'ERROR': 'has-background-danger-light',
        'WARNING': 'has-background-warning-light',
        'INFO': '',
        'DEBUG': ''
      }
      return classes[level] || ''
    },
    
    getAuditActionClass(action) {
      const classes = {
        'CREATE': 'success',
        'UPDATE': 'info',
        'DELETE': 'danger',
        'LOGIN': 'primary'
      }
      return classes[action] || 'light'
    }
  }
}
</script>

<style scoped lang="scss">
.button {
  transition: all 0.3s ease;
}

.button:hover {
  opacity: 0.9;
}

.settings-page {
  background: white;
}

.role-card {
  border-left: 4px solid rgba(0,0,0,0.1);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
}

.role-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.role-card.has-background-dark-blue {
  background: linear-gradient(135deg, #082b3f 0%, #0a3a52 100%) !important;
  color: white;
}

.role-card.has-background-black {
  background-color: #1a1a1a !important;
  color: white;
}

.permission-matrix {
  font-size: 0.9rem;
}

.permission-matrix tbody tr {
  vertical-align: middle;
}

.permission-matrix td {
  vertical-align: middle;
  padding: 0.75rem;
}

.permission-controls {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.tabs {
  margin-bottom: 2rem;
}

.tabs ul li a {
  border-bottom: 3px solid transparent;
  transition: all 0.3s ease;
}

.tabs ul li.is-active a {
  border-bottom-color: #082b3f;
  color: #082b3f;
}

/* Modal Styling */
.modal-card-head {
  border-bottom: 1px solid #dbdbdb;
}

.modal-card-body {
  padding: 1.5rem;
}

.modal-card-foot {
  background-color: #f5f5f5;
  border-top: 1px solid #dbdbdb;
  border-radius: 0 0 6px 6px;
  display: flex;
  justify-content: flex-end;
  padding: 1rem;
  gap: 0.5rem;
}

.notification {
  position: fixed;
  top: 70px;
  right: 20px;
  max-width: 400px;
  z-index: 200;
  animation: slideIn 0.3s ease-in-out;
}

@keyframes slideIn {
  from {
    transform: translateX(500px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style>
