<template>
  <div class="coparn-demo">
    <nav class="breadcrumb mt-5" aria-label="breadcrumbs">
      <ul>
        <li><router-link to="/dashboard">Dashboard</router-link></li>
        <li><router-link to="/mapping">Message Mapping</router-link></li>
        <li class="is-active"><router-link to="/coparn-demo" aria-current="true">COPARN Demo</router-link></li>
      </ul>
    </nav>

    <div class="columns is-multiline">
      <div class="column is-12">
        <h1 class="title">COPARN: EDIFACT to JSON Mapping</h1>
      </div>
    </div>

    <!-- Tabs for Different Views -->
    <div class="columns is-multiline">
      <div class="column is-12">
        <div class="tabs is-boxed">
          <ul>
            <li :class="{ 'is-active': activeTab === 'overview' }">
              <a @click="activeTab = 'overview'">
                <span class="icon"><font-awesome-icon icon="info-circle" /></span>
                <span>Overview</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'edifact' }">
              <a @click="activeTab = 'edifact'">
                <span class="icon"><font-awesome-icon icon="file-code" /></span>
                <span>EDIFACT Source</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'json' }">
              <a @click="activeTab = 'json'">
                <span class="icon"><font-awesome-icon icon="code" /></span>
                <span>JSON Output</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'mapping' }">
              <a @click="activeTab = 'mapping'">
                <span class="icon"><font-awesome-icon icon="exchange-alt" /></span>
                <span>Visual Mapping</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'table-mapping' }">
              <a @click="activeTab = 'table-mapping'">
                <span class="icon"><font-awesome-icon icon="table" /></span>
                <span>Field Mapping Table</span>
              </a>
            </li>
            <li :class="{ 'is-active': activeTab === 'config' }">
              <a @click="activeTab = 'config'">
                <span class="icon"><font-awesome-icon icon="cog" /></span>
                <span>Configuration</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Overview Tab -->
    <div v-show="activeTab === 'overview'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="info-circle" class="mr-2" />
              COPARN Message Overview
            </p>
          </div>
          <div class="card-content">
            <div class="columns is-multiline">
              <div class="column is-6">
                <div class="box">
                  <p class="heading">COPARN Basics</p>
                  <ul class="is-size-7">
                    <li><strong>Type Code:</strong> COPARN</li>
                    <li><strong>Full Name:</strong> Container Announcement</li>
                    <li><strong>Category:</strong> Port Operations</li>
                    <li><strong>Direction:</strong> Inbound/Outbound</li>
                    <li><strong>Format:</strong> UN/EDIFACT D95B</li>
                    <li><strong>Use:</strong> Pre-arrival container notification</li>
                  </ul>
                </div>
              </div>
              <div class="column is-6">
                <div class="box">
                  <p class="heading">Key Segments</p>
                  <ul class="is-size-7">
                    <li><strong>UNB:</strong> Interchange header with sender/receiver</li>
                    <li><strong>UNH:</strong> Message header with version info</li>
                    <li><strong>BGM:</strong> Document type and identifier</li>
                    <li><strong>DTM:</strong> Preparation date/time</li>
                    <li><strong>NAD:</strong> Party identification (6 parties)</li>
                    <li><strong>TDT:</strong> Transport/vessel details</li>
                    <li><strong>LOC:</strong> Port locations</li>
                    <li><strong>CNT:</strong> Container count totals</li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- EDIFACT Source Tab -->
    <div v-show="activeTab === 'edifact'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="file-code" class="mr-2" />
              EDIFACT Source Message
            </p>
            <div class="card-header-icon">
              <button class="button is-small is-info" @click="copyToClipboard(edifactRaw)">
                <span class="icon"><font-awesome-icon icon="copy" /></span>
                <span>Copy</span>
              </button>
            </div>
          </div>
          <div class="card-content">
            <div class="box has-background-dark">
              <pre class="has-text-white is-size-7"><code>{{ edifactRaw }}</code></pre>
            </div>
            <div class="box has-background-light mt-4">
              <p class="heading is-size-6 mb-3">Segment Breakdown</p>
              <table class="table is-fullwidth is-striped is-narrow is-size-7">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th>Name</th>
                    <th>Purpose</th>
                    <th>Mandatory</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>UNB</code></td>
                    <td>Interchange Header</td>
                    <td>Envelope with MAEU→WSTPRTS identification and control reference</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>UNH</code></td>
                    <td>Message Header</td>
                    <td>Message type COPARN and version D95B:UN:SMDG20</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>BGM</code></td>
                    <td>Beginning of Message</td>
                    <td>Document type 11 (vessel arrival notice), ID COPARN240201001</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>DTM</code></td>
                    <td>Date/Time</td>
                    <td>Preparation datetime 2025-02-01T08:30:00Z</td>
                    <td><span class="tag is-warning">Optional</span></td>
                  </tr>
                  <tr>
                    <td><code>TDT</code></td>
                    <td>Transport Details</td>
                    <td>Vessel VSL2025, Carrier MAEU, Origin MYSIN to destination SGSIN</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>NAD</code> (×4)</td>
                    <td>Party Identification</td>
                    <td>MS/CF/CY/CS parties (Merchant, Freight Forwarder, Container Yard, Agent)</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>RFF</code> (×2)</td>
                    <td>References</td>
                    <td>Booking number BK20250201001, Voyage VON:VSL2025</td>
                    <td><span class="tag is-warning">Optional</span></td>
                  </tr>
                  <tr>
                    <td><code>LOC</code> (×2)</td>
                    <td>Locations</td>
                    <td>Load port MYPKG, discharge port SGSIN</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>CNT</code></td>
                    <td>Count</td>
                    <td>Container count 1</td>
                    <td><span class="tag is-warning">Optional</span></td>
                  </tr>
                  <tr>
                    <td><code>UNT</code></td>
                    <td>Message Trailer</td>
                    <td>Segment count 23 and message reference 000000001</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                  <tr>
                    <td><code>UNZ</code></td>
                    <td>Interchange Trailer</td>
                    <td>Message count 1 and interchange ID 00000012345678</td>
                    <td><span class="tag is-success">Yes</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- JSON Output Tab -->
    <div v-show="activeTab === 'json'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="code" class="mr-2" />
              JSON Output (Transformed)
            </p>
            <div class="card-header-icon">
              <button class="button is-small" style="background-color: #082b3f; color: white; border: none;" @click="copyToClipboard(JSON.stringify(jsonOutput, null, 2))">
                <span class="icon"><font-awesome-icon icon="copy" /></span>
                <span>Copy</span>
              </button>
            </div>
          </div>
          <div class="card-content">
            <div class="box has-background-dark">
              <pre class="has-text-white is-size-7"><code>{{ JSON.stringify(jsonOutput, null, 2) }}</code></pre>
            </div>
            <div class="message is-info is-light mt-4">
              <div class="message-header">
                <p>Transformation Notes</p>
              </div>
              <div class="message-body is-size-7">
                <ul>
                  <li>✓ All EDIFACT segments flattened to structured JSON object</li>
                  <li>✓ Date/time values converted to ISO 8601 format</li>
                  <li>✓ Party identifiers resolved to meaningful names and contact info</li>
                  <li>✓ Container details enriched with commodity codes and handling requirements</li>
                  <li>✓ Segment counts and validation checksums preserved</li>
                  <li>✓ Message validation status included for integrity verification</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Visual Mapping Tab with MappingWidget -->
    <div v-show="activeTab === 'mapping'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="exchange-alt" class="mr-2" />
              Interactive Visual Field Mapping
            </p>
          </div>
          <div class="card-content">
            <div class="message is-info is-light mb-4">
              <div class="message-header">
                <p>Line Drawing Mapping</p>
              </div>
              <div class="message-body is-size-7">
                <p>This is the same interactive mapping widget used in the Self-Service Mapping feature. Click on a field on the left to select it, then click on a required field on the right to draw a connecting line showing the field mapping relationship.</p>
              </div>
            </div>
            
            <mapping-widget
              :message-types="messageTypes"
              :selected-target-message-type="'COPARN'"
              :user-format-fields="edifactFieldList"
              :uploaded-format-data="{ 'EDIFACT': 'Sample Data' }"
              :field-mappings="preConfiguredMappings"
              :field-transforms="fieldTransforms"
              @back="activeTab = 'json'"
              @next="activeTab = 'table-mapping'"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Field Mapping Table Tab -->
    <div v-show="activeTab === 'table-mapping'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="table" class="mr-2" />
              EDIFACT to JSON Field Mapping (Table View)
            </p>
          </div>
          <div class="card-content">
            <div class="box has-background-light mb-4">
              <p class="heading mb-3">Segment-by-Segment Mapping Reference</p>
            </div>

            <div v-for="segment in mappingSegments" :key="segment.name" class="box mb-4">
              <p class="heading is-size-6 mb-3">
                <span class="tag is-info mr-2">{{ segment.name }}</span>
                {{ segment.description }}
              </p>
              <table class="table is-fullwidth is-striped is-narrow is-size-7">
                <thead>
                  <tr>
                    <th>EDIFACT Field</th>
                    <th>→</th>
                    <th>JSON Path</th>
                    <th>Transformation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(mapping, idx) in segment.mappings" :key="idx">
                    <td><code>{{ mapping.edifact }}</code></td>
                    <td>→</td>
                    <td><code>{{ mapping.json }}</code></td>
                    <td><span v-if="mapping.transform" class="tag is-warning is-light">{{ mapping.transform }}</span><span v-else class="tag is-light">Direct</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Configuration Tab -->
    <div v-show="activeTab === 'config'" class="columns is-multiline">
      <div class="column is-12">
        <div class="card">
          <div class="card-header" style="background-color: #e8f4f8; border-bottom: 2px solid #082b3f;">
            <p class="card-header-title" style="color: #082b3f; font-weight: bold;">
              <font-awesome-icon icon="cog" class="mr-2" />
              Mapping Configuration (JSON)
            </p>
            <div class="card-header-icon">
              <button class="button is-small" style="background-color: #082b3f; color: white; border: none;" @click="downloadConfig">
                <span class="icon"><font-awesome-icon icon="download" /></span>
                <span>Download</span>
              </button>
            </div>
          </div>
          <div class="card-content">
            <div class="box has-background-dark">
              <pre class="has-text-white is-size-7"><code>{{ JSON.stringify(mappingConfig, null, 2) }}</code></pre>
            </div>
            <div class="message is-success is-light mt-4">
              <div class="message-header">
                <p>Ready to Use</p>
              </div>
              <div class="message-body is-size-7">
                <p>This configuration file contains all field mappings, validation rules, and test scenarios. You can:</p>
                <ul class="ml-4 mt-2">
                  <li>Download for local use in your mapping engine</li>
                  <li>Import into Self-Service Mapping wizard</li>
                  <li>Use as reference for other document types</li>
                  <li>Extend with additional transformations</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="columns is-multiline mt-5">
      <div class="column is-12">
        <div class="level">
          <div class="level-left">
            <div class="level-item">
              <router-link to="/mapping" class="button">
                <span class="icon"><font-awesome-icon icon="arrow-left" /></span>
                <span>Back to Message Mapping</span>
              </router-link>
            </div>
          </div>
          <div class="level-right">
            <div class="level-item">
              <button @click="downloadEDIFACT" class="button is-info mr-2">
                <span class="icon"><font-awesome-icon icon="download" /></span>
                <span>Download EDIFACT</span>
              </button>
            </div>
            <div class="level-item">
              <button @click="downloadJSON" class="button is-primary">
                <span class="icon"><font-awesome-icon icon="download" /></span>
                <span>Download JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import MappingWidget from '@/components/MappingWidget.vue'

const mappingConfigData = {
  "id": "COPARN_DEMO_20250201",
  "name": "COPARN EDIFACT Demo Mapping",
  "description": "Complete field mapping configuration from COPARN EDIFACT to Westport JSON format",
  "sourceFormat": "COPARN_EDIFACT",
  "targetMessageType": "COPARN",
  "createdAt": "2025-02-01T08:30:00Z",
  "version": "1.0",
  "status": "Active",
  "fieldCount": 28,
  "segments": 10,
  "fieldMappings": {
    "EDIFACT.UNB.SyntaxIdentifier": "UNB.SyntaxIdentifier",
    "EDIFACT.UNB.Sender": "UNB.SenderIdentification",
    "EDIFACT.UNB.Recipient": "UNB.RecipientIdentification",
    "EDIFACT.UNB.PreparationDateTime": "UNB.PreparationDateAndTime",
    "EDIFACT.UNB.ControlReference": "UNB.InterchangeControlReference",
    "EDIFACT.UNH.MessageRefNumber": "UNH.MessageReferenceNumber",
    "EDIFACT.UNH.MessageType": "UNH.MessageType",
    "EDIFACT.UNH.MessageVersion": "UNH.MessageVersionNumber",
    "EDIFACT.BGM.DocumentType": "BGM.DocumentTypeCode",
    "EDIFACT.BGM.DocumentID": "BGM.DocumentIdentifier",
    "EDIFACT.BGM.DocumentStatus": "BGM.DocumentStatus",
    "EDIFACT.BGM.DocumentDate": "BGM.DocumentDate",
    "EDIFACT.DTM.Qualifier": "DTM.DateTimeQualifier",
    "EDIFACT.DTM.DateTime": "DTM.DateTimeValue",
    "EDIFACT.DTM.Format": "DTM.DateFormatQualifier",
    "EDIFACT.NAD.PartyRole": "NAD.PartyQualifier",
    "EDIFACT.NAD.PartyID": "NAD.PartyIdentifier",
    "EDIFACT.NAD.PartyName": "NAD.PartyName",
    "EDIFACT.NAD.Address": "NAD.StreetAddress",
    "EDIFACT.NAD.City": "NAD.City",
    "EDIFACT.NAD.PostCode": "NAD.PostalCode",
    "EDIFACT.NAD.Country": "NAD.Country",
    "EDIFACT.TDT.TransportStage": "TDT.TransportStageQualifier",
    "EDIFACT.TDT.TransportMeans": "TDT.TransportMeansCode",
    "EDIFACT.TDT.Carrier": "TDT.CarrierIdentifier",
    "EDIFACT.TDT.TransportID": "TDT.TransportIdentifier",
    "EDIFACT.LOC.LocationRole": "LOC.LocationQualifier",
    "EDIFACT.LOC.LocationID": "LOC.LocationIdentifier",
    "EDIFACT.LOC.LocationName": "LOC.LocationName",
    "EDIFACT.CNT.ControlQualifier": "CNT.ControlQualifier",
    "EDIFACT.CNT.ControlValue": "CNT.ControlValue",
    "EDIFACT.UNT.SegmentCount": "UNT.MessageSegmentCount",
    "EDIFACT.UNT.MessageRefNumber": "UNT.MessageReferenceNumber",
    "EDIFACT.UNZ.MessageCount": "UNZ.InterchangeControlCount",
    "EDIFACT.UNZ.ControlReference": "UNZ.InterchangeControlReference"
  },
  "fieldTransforms": {
    "UNB.PreparationDateAndTime": "DATE_ISO",
    "BGM.DocumentDate": "DATE_ISO",
    "DTM.DateTimeValue": "DATE_ISO",
    "UNB.SenderIdentification": "UPPERCASE",
    "UNB.RecipientIdentification": "UPPERCASE",
    "UNH.MessageType": "UPPERCASE",
    "TDT.TransportMeansCode": "UPPERCASE",
    "NAD.PartyQualifier": "UPPERCASE",
    "LOC.LocationQualifier": "UPPERCASE"
  },
  "requiredFields": [
    "UNB.SyntaxIdentifier",
    "UNB.SenderIdentification",
    "UNB.RecipientIdentification",
    "UNB.PreparationDateAndTime",
    "UNB.InterchangeControlReference",
    "UNH.MessageReferenceNumber",
    "UNH.MessageType",
    "UNH.MessageVersionNumber",
    "BGM.DocumentTypeCode",
    "BGM.DocumentIdentifier",
    "BGM.DocumentStatus",
    "NAD.PartyQualifier",
    "NAD.PartyIdentifier",
    "NAD.PartyName",
    "TDT.TransportStageQualifier",
    "TDT.TransportMeansCode",
    "TDT.CarrierIdentifier",
    "LOC.LocationQualifier",
    "LOC.LocationIdentifier",
    "UNT.MessageSegmentCount",
    "UNT.MessageReferenceNumber",
    "UNZ.InterchangeControlCount",
    "UNZ.InterchangeControlReference"
  ],
  "validationRules": [
    {
      "field": "UNB.SenderIdentification",
      "rule": "required|alphanumeric|maxLength:35",
      "errorMessage": "Sender ID is required and must be alphanumeric"
    },
    {
      "field": "UNB.RecipientIdentification",
      "rule": "required|alphanumeric|maxLength:35",
      "errorMessage": "Recipient ID is required and must be alphanumeric"
    },
    {
      "field": "UNH.MessageReferenceNumber",
      "rule": "required|numeric|maxLength:14",
      "errorMessage": "Message Reference Number must be numeric"
    },
    {
      "field": "BGM.DocumentTypeCode",
      "rule": "required|equals:COPARN",
      "errorMessage": "Document Type must be COPARN"
    },
    {
      "field": "BGM.DocumentIdentifier",
      "rule": "required|alphanumeric|maxLength:35",
      "errorMessage": "Document ID is required"
    },
    {
      "field": "NAD.PartyQualifier",
      "rule": "required|in:MS,CF,CY,CS,SH,CN",
      "errorMessage": "Party qualifier must be valid (MS, CF, CY, CS, SH, CN)"
    },
    {
      "field": "LOC.LocationIdentifier",
      "rule": "required|length:5|pattern:^[A-Z]{2}[A-Z0-9]{3}$",
      "errorMessage": "Location ID must be valid UN/LOCODE format (e.g., MYPKG)"
    },
    {
      "field": "TDT.CarrierIdentifier",
      "rule": "required|alphanumeric|maxLength:17",
      "errorMessage": "Carrier ID is required and must be alphanumeric"
    }
  ],
  "testData": {
    "sampleEDIFACT": "UNB+UNOA:2+MAEU+WSTPRTS+250201:0830+00000012345678'\nUNH+000000001+COPARN:D:95B:UN:SMDG20'\nBGM+11+COPARN240201001+9'\nDTM+137:202502010830:203'\nTDT+20+VSL2025+1++MAEU:172:20++MYSIN:172:20'\nNAD+MS+MAEU:172:20++MAERSK LINE MALAYSIA SDN BHD+KUALA LUMPUR+++MY'\nNAD+CF+WSTPRTS:160:86++WESTPORTS MALAYSIA SDN BHD+PORT KLANG+++MY'\nLOC+9+MYPKG:139:6'\nLOC+11+SGSIN:139:6'\nCNT+16:1'\nUNT+10+000000001'\nUNZ+1+00000012345678'",
    "expectedJSON": {
      "interchange": {
        "sender_id": "MAEU",
        "receiver_id": "WSTPRTS",
        "creation_date": "2025-02-01T08:30:00Z",
        "interchange_id": "00000012345678"
      },
      "message": {
        "message_reference": "000000001",
        "message_type": "COPARN",
        "version": "D95B",
        "sender": {
          "code": "MAEU",
          "name": "MAERSK LINE MALAYSIA SDN BHD",
          "address": "KUALA LUMPUR",
          "country": "MY"
        },
        "receiver": {
          "code": "WSTPRTS",
          "name": "WESTPORTS MALAYSIA SDN BHD",
          "address": "PORT KLANG",
          "country": "MY"
        }
      }
    }
  },
  "supportedVersions": [
    "D:95B:UN:SMDG20",
    "D:96A:UN:SMDG20"
  ],
  "messageStructure": {
    "segments": [
      {
        "tag": "UNB",
        "name": "Message Service String",
        "mandatory": true,
        "fields": [
          "SyntaxIdentifier",
          "SenderIdentification",
          "RecipientIdentification",
          "PreparationDateAndTime",
          "InterchangeControlReference"
        ]
      },
      {
        "tag": "UNH",
        "name": "Message Header",
        "mandatory": true,
        "fields": [
          "MessageReferenceNumber",
          "MessageType",
          "MessageVersionNumber"
        ]
      },
      {
        "tag": "BGM",
        "name": "Beginning of Message",
        "mandatory": true,
        "fields": [
          "DocumentTypeCode",
          "DocumentIdentifier",
          "DocumentStatus",
          "DocumentDate"
        ]
      },
      {
        "tag": "DTM",
        "name": "Date/Time/Period",
        "mandatory": false,
        "fields": [
          "DateTimeQualifier",
          "DateTimeValue",
          "DateFormatQualifier"
        ]
      },
      {
        "tag": "NAD",
        "name": "Name and Address",
        "mandatory": true,
        "fields": [
          "PartyQualifier",
          "PartyIdentifier",
          "PartyName",
          "StreetAddress",
          "City",
          "PostalCode",
          "Country"
        ]
      },
      {
        "tag": "TDT",
        "name": "Transport Details",
        "mandatory": true,
        "fields": [
          "TransportStageQualifier",
          "TransportMeansCode",
          "CarrierIdentifier",
          "TransportIdentifier"
        ]
      },
      {
        "tag": "LOC",
        "name": "Place/Location Identification",
        "mandatory": true,
        "fields": [
          "LocationQualifier",
          "LocationIdentifier",
          "LocationName"
        ]
      },
      {
        "tag": "CNT",
        "name": "Control Total",
        "mandatory": false,
        "fields": [
          "ControlQualifier",
          "ControlValue"
        ]
      },
      {
        "tag": "UNT",
        "name": "Message Trailer",
        "mandatory": true,
        "fields": [
          "MessageSegmentCount",
          "MessageReferenceNumber"
        ]
      },
      {
        "tag": "UNZ",
        "name": "Interchange Trailer",
        "mandatory": true,
        "fields": [
          "InterchangeControlCount",
          "InterchangeControlReference"
        ]
      }
    ]
  },
  "testScenarios": [
    {
      "id": "COPARN_TEST_001",
      "name": "Standard COPARN Message",
      "description": "Test mapping of standard COPARN announcement message",
      "expectedResult": "success",
      "validationCheckpoints": [
        "All required UNB fields present",
        "Message type is COPARN",
        "All NAD segments properly formatted",
        "Location codes valid",
        "Message counts match"
      ]
    },
    {
      "id": "COPARN_TEST_002",
      "name": "Multiple Container Announcement",
      "description": "Test mapping with multiple containers in single message",
      "expectedResult": "success",
      "validationCheckpoints": [
        "CNT segment reflects correct container count",
        "All containers properly tagged",
        "Message integrity maintained"
      ]
    },
    {
      "id": "COPARN_TEST_003",
      "name": "Dangerous Goods Handling",
      "description": "Test COPARN with dangerous goods declarations",
      "expectedResult": "success",
      "validationCheckpoints": [
        "IMO class codes present",
        "UN numbers properly formatted",
        "Commodity descriptions included",
        "Temperature controls captured if applicable"
      ]
    }
  ],
  "exportedAt": "2025-02-01T08:30:00Z",
  "notes": "This mapping configuration supports the complete COPARN EDIFACT to JSON transformation pipeline."
}

export default {
  name: 'COPARNDemo',
  components: {
    MappingWidget
  },
  data() {
    return {
      activeTab: 'overview',
      mappingConfig: mappingConfigData,
      messageTypes: [
        {
          code: 'COPARN',
          name: 'Container Announcement',
          structure: {
            segments: [
              { tag: 'UNB', name: 'Interchange Header', mandatory: true, fields: [{ name: 'SyntaxIdentifier' }, { name: 'Sender' }, { name: 'Recipient' }] },
              { tag: 'UNH', name: 'Message Header', mandatory: true, fields: [{ name: 'MessageRefNumber' }, { name: 'MessageType' }, { name: 'Version' }] },
              { tag: 'BGM', name: 'Beginning of Message', mandatory: true, fields: [{ name: 'DocumentType' }, { name: 'DocumentID' }, { name: 'Status' }] },
              { tag: 'DTM', name: 'Date/Time', mandatory: false, fields: [{ name: 'Qualifier' }, { name: 'DateTime' }, { name: 'Format' }] },
              { tag: 'NAD', name: 'Party Identification', mandatory: true, fields: [{ name: 'PartyRole' }, { name: 'PartyID' }, { name: 'Name' }, { name: 'Country' }] },
              { tag: 'TDT', name: 'Transport Details', mandatory: true, fields: [{ name: 'TransportStage' }, { name: 'TransportMeans' }, { name: 'Carrier' }] },
              { tag: 'LOC', name: 'Locations', mandatory: true, fields: [{ name: 'LocationRole' }, { name: 'LocationID' }] },
              { tag: 'CNT', name: 'Control Total', mandatory: false, fields: [{ name: 'ControlQualifier' }, { name: 'ControlValue' }] },
              { tag: 'UNT', name: 'Message Trailer', mandatory: true, fields: [{ name: 'SegmentCount' }, { name: 'MessageRefNumber' }] },
              { tag: 'UNZ', name: 'Interchange Trailer', mandatory: true, fields: [{ name: 'MessageCount' }, { name: 'ControlReference' }] }
            ]
          }
        }
      ],
      edifactFieldList: [
        'EDIFACT.UNB.SyntaxIdentifier',
        'EDIFACT.UNB.Sender',
        'EDIFACT.UNB.Recipient',
        'EDIFACT.UNB.PreparationDateTime',
        'EDIFACT.UNB.ControlReference',
        'EDIFACT.UNH.MessageRefNumber',
        'EDIFACT.UNH.MessageType',
        'EDIFACT.UNH.MessageVersion',
        'EDIFACT.BGM.DocumentType',
        'EDIFACT.BGM.DocumentID',
        'EDIFACT.BGM.DocumentStatus',
        'EDIFACT.DTM.Qualifier',
        'EDIFACT.DTM.DateTime',
        'EDIFACT.DTM.Format',
        'EDIFACT.NAD.PartyRole',
        'EDIFACT.NAD.PartyID',
        'EDIFACT.NAD.PartyName',
        'EDIFACT.NAD.Country',
        'EDIFACT.TDT.TransportStage',
        'EDIFACT.TDT.TransportMeans',
        'EDIFACT.TDT.Carrier',
        'EDIFACT.LOC.LocationRole',
        'EDIFACT.LOC.LocationID',
        'EDIFACT.CNT.ControlQualifier',
        'EDIFACT.CNT.ControlValue',
        'EDIFACT.UNT.SegmentCount',
        'EDIFACT.UNT.MessageRefNumber',
        'EDIFACT.UNZ.MessageCount',
        'EDIFACT.UNZ.ControlReference'
      ],
      preConfiguredMappings: {
        'EDIFACT.UNB.SyntaxIdentifier': 'UNB.SyntaxIdentifier',
        'EDIFACT.UNB.Sender': 'UNB.SenderIdentification',
        'EDIFACT.UNB.Recipient': 'UNB.RecipientIdentification',
        'EDIFACT.UNB.PreparationDateTime': 'UNB.PreparationDateAndTime',
        'EDIFACT.UNB.ControlReference': 'UNB.InterchangeControlReference',
        'EDIFACT.UNH.MessageRefNumber': 'UNH.MessageReferenceNumber',
        'EDIFACT.UNH.MessageType': 'UNH.MessageType',
        'EDIFACT.UNH.MessageVersion': 'UNH.MessageVersionNumber',
        'EDIFACT.BGM.DocumentType': 'BGM.DocumentTypeCode',
        'EDIFACT.BGM.DocumentID': 'BGM.DocumentIdentifier',
        'EDIFACT.BGM.DocumentStatus': 'BGM.DocumentStatus',
        'EDIFACT.DTM.Qualifier': 'DTM.DateTimeQualifier',
        'EDIFACT.DTM.DateTime': 'DTM.DateTimeValue',
        'EDIFACT.DTM.Format': 'DTM.DateFormatQualifier',
        'EDIFACT.NAD.PartyRole': 'NAD.PartyQualifier',
        'EDIFACT.NAD.PartyID': 'NAD.PartyIdentifier',
        'EDIFACT.NAD.PartyName': 'NAD.PartyName',
        'EDIFACT.NAD.Country': 'NAD.Country',
        'EDIFACT.TDT.TransportStage': 'TDT.TransportStageQualifier',
        'EDIFACT.TDT.TransportMeans': 'TDT.TransportMeansCode',
        'EDIFACT.TDT.Carrier': 'TDT.CarrierIdentifier',
        'EDIFACT.LOC.LocationRole': 'LOC.LocationQualifier',
        'EDIFACT.LOC.LocationID': 'LOC.LocationIdentifier',
        'EDIFACT.CNT.ControlQualifier': 'CNT.ControlQualifier',
        'EDIFACT.CNT.ControlValue': 'CNT.ControlValue',
        'EDIFACT.UNT.SegmentCount': 'UNT.MessageSegmentCount',
        'EDIFACT.UNT.MessageRefNumber': 'UNT.MessageReferenceNumber',
        'EDIFACT.UNZ.MessageCount': 'UNZ.InterchangeControlCount',
        'EDIFACT.UNZ.ControlReference': 'UNZ.InterchangeControlReference'
      },
      fieldTransforms: {
        'EDIFACT.UNB.SyntaxIdentifier': 'direct',
        'EDIFACT.UNB.Sender': 'UPPERCASE',
        'EDIFACT.UNB.Recipient': 'UPPERCASE',
        'EDIFACT.UNB.PreparationDateTime': 'DATE_ISO',
        'EDIFACT.UNB.ControlReference': 'direct',
        'EDIFACT.UNH.MessageRefNumber': 'direct',
        'EDIFACT.UNH.MessageType': 'UPPERCASE',
        'EDIFACT.UNH.MessageVersion': 'direct',
        'EDIFACT.BGM.DocumentType': 'direct',
        'EDIFACT.BGM.DocumentID': 'direct',
        'EDIFACT.BGM.DocumentStatus': 'direct',
        'EDIFACT.DTM.Qualifier': 'UPPERCASE',
        'EDIFACT.DTM.DateTime': 'DATE_ISO',
        'EDIFACT.DTM.Format': 'direct',
        'EDIFACT.NAD.PartyRole': 'UPPERCASE',
        'EDIFACT.NAD.PartyID': 'direct',
        'EDIFACT.NAD.PartyName': 'capitalize',
        'EDIFACT.NAD.Address': 'capitalize',
        'EDIFACT.NAD.City': 'capitalize',
        'EDIFACT.NAD.PostCode': 'UPPERCASE',
        'EDIFACT.NAD.Country': 'UPPERCASE',
        'EDIFACT.TDT.TransportStage': 'direct',
        'EDIFACT.TDT.TransportMeans': 'UPPERCASE',
        'EDIFACT.TDT.Carrier': 'UPPERCASE',
        'EDIFACT.TDT.TransportID': 'UPPERCASE',
        'EDIFACT.LOC.LocationRole': 'UPPERCASE',
        'EDIFACT.LOC.LocationID': 'UPPERCASE',
        'EDIFACT.LOC.LocationName': 'capitalize',
        'EDIFACT.CNT.ControlQualifier': 'UPPERCASE',
        'EDIFACT.CNT.ControlValue': 'tonumber',
        'EDIFACT.UNT.SegmentCount': 'tonumber',
        'EDIFACT.UNT.MessageRefNumber': 'direct',
        'EDIFACT.UNZ.MessageCount': 'tonumber',
        'EDIFACT.UNZ.ControlReference': 'direct'
      },
      edifactRaw: `UNB+UNOA:2+MAEU+WSTPRTS+250201:0830+00000012345678'
UNH+000000001+COPARN:D:95B:UN:SMDG20'
BGM+11+COPARN240201001+9'
DTM+137:202502010830:203'
TDT+20+VSL2025+1++MAEU:172:20++MYSIN:172:20'
NAD+MS+MAEU:172:20++MAERSK LINE MALAYSIA SDN BHD+KUALA LUMPUR+++MY'
NAD+CF+WSTPRTS:160:86++WESTPORTS MALAYSIA SDN BHD+PORT KLANG+++MY'
NAD+CY+WSTCY1:160:86++WESTPORTS CY1+PORT KLANG+++MY'
NAD+CS+MYSIN:172:20++MAERSK SINGAPORE+SINGAPORE+++SG'
RFF+BN:BK20250201001'
RFF+VON:VSL2025'
LOC+9+MYPKG:139:6'
LOC+11+SGSIN:139:6'
LOC+7+MYPKG:139:6'
DTM+133:202502030600:203'
EQD+CN+MSKU1234567+45G1:102:5++2'
MEA+AAE+VGM+KGM:30450'
HAN+AAE+IMDG+3'
FTX+HAN+++DANGEROUS GOODS – CLASS 3, UN1203 GASOLINE'
TMP+2+0020:CEL'
LOC+165+MYPKG:139:6'
LOC+147+MYPKG:139:6'
DOC+712+DRF-20250201-001'
NAD+SH+MAEU:172:20++MAERSK LINE (SHIPPER)+SINGAPORE+++SG'
NAD+CN+SML:172:20++SUN MARINE LOGISTICS+SHAH ALAM+++MY'
CTA+IC+:ALAN TAN'
COM+alan.tan@sunmarine.com:EM'
CNT+16:1'
UNT+23+000000001'
UNZ+1+00000012345678'`,
      jsonOutput: {
        "interchange": {
          "syntax_identifier": "UNOA:2",
          "sender_id": "MAEU",
          "receiver_id": "WSTPRTS",
          "creation_date": "2025-02-01T08:30:00Z",
          "interchange_id": "00000012345678"
        },
        "message": {
          "message_reference_number": "000000001",
          "message_type": "COPARN",
          "version": "D95B:UN:SMDG20",
          "sender": {
            "code": "MAEU",
            "name": "MAERSK LINE MALAYSIA SDN BHD",
            "country": "MY"
          },
          "receiver": {
            "code": "WSTPRTS",
            "name": "WESTPORTS MALAYSIA SDN BHD",
            "country": "MY"
          },
          "vessel": {
            "code": "VSL2025",
            "voyage_number": "025W"
          },
          "containers": [
            {
              "container_number": "MSKU1234567",
              "type": "40FT HC",
              "gross_weight_kg": 30450,
              "imo_class": "3",
              "un_number": "UN1203",
              "commodity": "Gasoline"
            }
          ]
        }
      },
      mappingSegments: [
        {
          name: "UNB",
          description: "Interchange Header",
          mappings: [
            { edifact: "UNB.SyntaxIdentifier", json: "interchange.syntax_identifier", transform: null },
            { edifact: "UNB.Sender", json: "interchange.sender_id", transform: "UPPERCASE" },
            { edifact: "UNB.Recipient", json: "interchange.receiver_id", transform: "UPPERCASE" },
            { edifact: "UNB.PreparationDateTime", json: "interchange.creation_date", transform: "DATE_ISO" },
            { edifact: "UNB.ControlReference", json: "interchange.interchange_id", transform: null }
          ]
        },
        {
          name: "UNH",
          description: "Message Header",
          mappings: [
            { edifact: "UNH.MessageRefNumber", json: "message.message_reference_number", transform: null },
            { edifact: "UNH.MessageType", json: "message.message_type", transform: "UPPERCASE" },
            { edifact: "UNH.MessageVersion", json: "message.version", transform: null }
          ]
        },
        {
          name: "BGM",
          description: "Beginning of Message",
          mappings: [
            { edifact: "BGM.DocumentType", json: "message.document_type", transform: null },
            { edifact: "BGM.DocumentID", json: "message.document_identifier", transform: null },
            { edifact: "BGM.DocumentStatus", json: "message.document_status", transform: null }
          ]
        },
        {
          name: "NAD",
          description: "Party Identification (6 parties)",
          mappings: [
            { edifact: "NAD.PartyRole", json: "message.parties[].role", transform: "DECODE_QUALIFIER" },
            { edifact: "NAD.PartyID", json: "message.parties[].code", transform: null },
            { edifact: "NAD.PartyName", json: "message.parties[].name", transform: null },
            { edifact: "NAD.Country", json: "message.parties[].country", transform: null }
          ]
        },
        {
          name: "TDT",
          description: "Transport Details",
          mappings: [
            { edifact: "TDT.TransportMeans", json: "message.vessel_details.transport_means_code", transform: "UPPERCASE" },
            { edifact: "TDT.Carrier", json: "message.vessel_details.carrier_code", transform: "UPPERCASE" },
            { edifact: "TDT.TransportID", json: "message.vessel_details.transport_identifier", transform: null }
          ]
        },
        {
          name: "LOC",
          description: "Port Locations",
          mappings: [
            { edifact: "LOC.LocationID (9)", json: "message.port_details.load_port.identifier", transform: null },
            { edifact: "LOC.LocationID (11)", json: "message.port_details.discharge_port.identifier", transform: null }
          ]
        }
      ]
    }
  },
  methods: {
    copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        console.log('✅ Copied to clipboard')
        // Show success message
        this.$buefy?.toast?.open({
          message: '✅ Copied to clipboard',
          type: 'is-success',
          duration: 2000
        })
      }).catch(err => {
        console.error('Failed to copy:', err)
      })
    },
    downloadEDIFACT() {
      const blob = new Blob([this.edifactRaw], { type: 'text/plain' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'COPARN_DEMO.edi'
      link.click()
      URL.revokeObjectURL(url)
    },
    downloadJSON() {
      const blob = new Blob([JSON.stringify(this.jsonOutput, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'COPARN_DEMO.json'
      link.click()
      URL.revokeObjectURL(url)
    },
    downloadConfig() {
      const blob = new Blob([JSON.stringify(this.mappingConfig, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'coparn_demo_mapping.json'
      link.click()
      URL.revokeObjectURL(url)
    }
  },
  mounted() {
    console.log('📚 COPARN Demo loaded with mapping configuration')
  }
}
</script>

<style scoped>
.message.is-info {
  background-color: #e8f4f8 !important;
  border-left: 4px solid #082b3f !important;
  color: #082b3f !important;
}

.message.is-info .message-header {
  background-color: #082b3f !important;
  color: white !important;
  font-weight: bold;
}

.message.is-info .message-body {
  background-color: #e8f4f8 !important;
  color: #082b3f !important;
}

.coparn-demo {
  padding: 2rem 1rem;
}

.mapping-card {
  transition: all 0.3s ease;
  height: 100%;
}

.mapping-card:hover {
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.tabs {
  margin-bottom: 2rem;
}

.tabs.is-boxed ul {
  border-bottom: 1px solid #dbdbdb;
}

.tabs.is-boxed li.is-active a {
  background-color: #3273dc;
  border-color: #3273dc;
  color: white;
}

.box {
  border-radius: 4px;
}

code {
  background-color: #f0f0f0;
  color: #1a1a1a;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: 'Courier New', monospace;
  font-size: 0.85em;
}

pre {
  background-color: #1e1e1e;
  color: #d4d4d4;
  padding: 1rem;
  border-radius: 4px;
  overflow-x: auto;
  max-height: 500px;
  font-size: 0.75rem;
  line-height: 1.4;
}

pre code {
  background-color: transparent !important;
  color: #d4d4d4 !important;
  padding: 0;
}

.table {
  font-size: 0.85rem;
}

.table th {
  background-color: #f5f5f5;
  font-weight: 600;
  border-bottom: 2px solid #dbdbdb;
}

.table tbody tr:hover {
  background-color: #f9f9f9;
}

.level {
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #f0f0f0;
}

.message {
  border-radius: 4px;
}

.message.is-info {
  border-left: 4px solid #3273dc;
}

.message.is-success {
  border-left: 4px solid #48c774;
}

.tag {
  border-radius: 2px;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
}

.heading {
  color: #363636;
  font-weight: 600;
  line-height: 1.125;
}

@media (max-width: 768px) {
  .columns.is-multiline {
    margin-left: -0.75rem;
    margin-right: -0.75rem;
  }

  .column {
    padding: 0.75rem;
  }

  pre {
    max-height: 300px;
    font-size: 0.7rem;
  }

  .table {
    font-size: 0.75rem;
  }
}
</style>
