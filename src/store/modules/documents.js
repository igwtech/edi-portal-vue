const documentSpecs = {
  "documentSpecifications": [
    {
      "id": 1,
      "code": "CODECO",
      "name": "Container Gate In/Out",
      "category": "Gate Movement",
      "direction": "Both",
      "primaryFormat": "JSON",
      "primaryInterface": "DB API/REST",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 2,
      "code": "COARRI",
      "name": "Vessel Discharge/Load",
      "category": "Vessel Movement",
      "direction": "Both",
      "primaryFormat": "JSON",
      "primaryInterface": "DB API/REST",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 3,
      "code": "COPARN",
      "name": "Export Booking Laden/MT",
      "category": "Booking",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "SFTP/Email",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D00B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D10B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 4,
      "code": "IFTMBC",
      "name": "Export Booking Laden/MT",
      "category": "Booking",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "SFTP/Email",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D98A",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D10B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 5,
      "code": "COPRAR",
      "name": "Discharge and Loading Order",
      "category": "Order",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "SFTP/Email",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D00B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D10B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 6,
      "code": "COREOR",
      "name": "EDO Release",
      "category": "Release",
      "direction": "Both",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "Email",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D98B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D10B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "Email",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 7,
      "code": "COREOR-IMP",
      "name": "FOT Creation in OPUS",
      "category": "FOT",
      "direction": "Outbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "DB",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 8,
      "code": "CUSRES-EXP",
      "name": "Export Release in OPUS",
      "category": "Release",
      "direction": "Outbound",
      "primaryFormat": "TXT",
      "primaryInterface": "JSON",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "JSON",
          "supported": true
        },
        {
          "format": "Text",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 9,
      "code": "ORDERS",
      "name": "Work Order by SCN",
      "category": "Order",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "Email",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D00A",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "Email",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 10,
      "code": "CMA_BSR",
      "name": "Export Booking for CMA",
      "category": "Booking",
      "direction": "Inbound",
      "primaryFormat": "JSON",
      "primaryInterface": "API/REST",
      "primaryInterfaceSupported": true,
      "alternateFormats": [],
      "transportMethods": [
        {
          "method": "API/REST",
          "supported": true
        }
      ],
      "backendDatabase": "None",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 11,
      "code": "PKNET-INC",
      "name": "Incoming Government",
      "category": "Government",
      "direction": "Inbound",
      "primaryFormat": "CSV",
      "primaryInterface": "FTP",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "CSV",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 12,
      "code": "PKNET-OUT",
      "name": "Outgoing PKNET Data",
      "category": "Government",
      "direction": "Outbound",
      "primaryFormat": "None",
      "primaryInterface": "DB Oracle JDBC",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "CSV",
          "supported": true
        },
        {
          "format": "Excel",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": false
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 13,
      "code": "CUSDEC-LPK",
      "name": "LPK ZB Declaration",
      "category": "Customs Declaration",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "HTTPS",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "921",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "HTTPS",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 14,
      "code": "CUSDEC-PKFZ",
      "name": "PKFZ ZB Declaration",
      "category": "Customs Declaration",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "FTP",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "921",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 15,
      "code": "GCS",
      "name": "Import Release",
      "category": "Release",
      "direction": "Inbound",
      "primaryFormat": "TXT",
      "primaryInterface": "JSON",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "Text",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 16,
      "code": "VERMAS",
      "name": "Verified Gross Mass",
      "category": "Cargo Info",
      "direction": "Inbound",
      "primaryFormat": "None",
      "primaryInterface": "DB Oracle JDBC",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D95B",
          "supported": false
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": false
        },
        {
          "method": "FTP",
          "supported": false
        },
        {
          "method": "Email",
          "supported": false
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 17,
      "code": "CUSCAR-INC",
      "name": "Container and Conventional",
      "category": "Customs",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "HTTPS",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "921",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "HTTPS",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 18,
      "code": "CUSCAR-OUT",
      "name": "DMP6 Declaration",
      "category": "Customs",
      "direction": "Outbound",
      "primaryFormat": "BAPI",
      "primaryInterface": "API/REST",
      "primaryInterfaceSupported": true,
      "alternateFormats": [],
      "transportMethods": [
        {
          "method": "API/REST",
          "supported": true
        }
      ],
      "backendDatabase": "CUSCAR EDIFACT 921",
      "databaseSupported": false,
      "status": "Active"
    },
    {
      "id": 19,
      "code": "POPRES",
      "name": "ZB Acknowledgement",
      "category": "Acknowledgement",
      "direction": "Outbound",
      "primaryFormat": "None",
      "primaryInterface": "DB Oracle JDBC",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "921",
          "supported": false
        }
      ],
      "transportMethods": [
        {
          "method": "HTTPS",
          "supported": false
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 20,
      "code": "TPFREP",
      "name": "Terminal Performance",
      "category": "Performance",
      "direction": "Outbound",
      "primaryFormat": "BAPI",
      "primaryInterface": "API/REST",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D00B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 21,
      "code": "UCUSTOMS-INC",
      "name": "Customs Messages",
      "category": "Customs",
      "direction": "Inbound",
      "primaryFormat": "XML",
      "primaryInterface": "FTP",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "XML",
          "version": "1.0",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 22,
      "code": "UCUSTOMS-OUT",
      "name": "Internal Customs Messages",
      "category": "Customs",
      "direction": "Outbound",
      "primaryFormat": "DB",
      "primaryInterface": "DB Oracle JDBC",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "XML",
          "version": "1.0",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "backendDatabase": "DB Oracle JDBC",
      "databaseSupported": true,
      "status": "Active"
    },
    {
      "id": 23,
      "code": "INVOIC",
      "name": "Invoice",
      "category": "Invoice",
      "direction": "Outbound",
      "primaryFormat": "EDI",
      "primaryInterface": "DB Oracle JDBC",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "D00A",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "SFTP",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        },
        {
          "method": "Email",
          "supported": true
        }
      ],
      "status": "Active"
    },
    {
      "id": 24,
      "code": "IFTDGN",
      "name": "DG Declaration",
      "category": "Dangerous Goods",
      "direction": "Inbound",
      "primaryFormat": "EDIFACT",
      "primaryInterface": "HTTPS",
      "primaryInterfaceSupported": true,
      "alternateFormats": [
        {
          "format": "EDIFACT",
          "version": "971",
          "supported": true
        },
        {
          "format": "EDIFACT",
          "version": "D10B",
          "supported": true
        }
      ],
      "transportMethods": [
        {
          "method": "HTTPS",
          "supported": true
        },
        {
          "method": "FTP",
          "supported": true
        }
      ],
      "status": "Active"
    }
  ],
  "categories": [
    "Gate Movement",
    "Vessel Movement",
    "Booking",
    "Order",
    "Release",
    "FOT",
    "Government",
    "Customs Declaration",
    "Customs",
    "Cargo Info",
    "Acknowledgement",
    "Performance",
    "Invoice",
    "Dangerous Goods"
  ],
  "supportedFormats": [
    "JSON",
    "EDIFACT",
    "XML",
    "CSV",
    "TXT",
    "EDI",
    "BAPI"
  ],
  "supportedTransportMethods": [
    "API/REST",
    "SFTP",
    "FTP",
    "Email",
    "HTTPS",
    "DB Oracle JDBC"
  ],
  "directions": [
    "Inbound",
    "Outbound",
    "Both"
  ]
}

// Message structures with required fields for EDI messages
const messageStructures = {
  "COPARN": {
    code: "COPARN",
    name: "Container Announcement",
    structure: {
      segments: [
        { tag: "UNB", name: "Message Service String", mandatory: true, fields: [{ name: "SyntaxIdentifier" }, { name: "SenderIdentification" }, { name: "RecipientIdentification" }, { name: "PreparationDateAndTime" }, { name: "InterchangeControlReference" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageReferenceNumber" }, { name: "MessageType" }, { name: "MessageVersionNumber" }] },
        { tag: "BGM", name: "Beginning of Message", mandatory: true, fields: [{ name: "DocumentTypeCode" }, { name: "DocumentIdentifier" }, { name: "DocumentStatus" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Date/Time/Period", mandatory: false, fields: [{ name: "DateTimeQualifier" }, { name: "DateTimeValue" }, { name: "DateFormatQualifier" }] },
        { tag: "NAD", name: "Name and Address", mandatory: true, fields: [{ name: "PartyQualifier" }, { name: "PartyIdentifier" }, { name: "PartyName" }, { name: "StreetAddress" }, { name: "City" }, { name: "PostalCode" }, { name: "Country" }] },
        { tag: "TDT", name: "Transport Details", mandatory: true, fields: [{ name: "TransportStageQualifier" }, { name: "TransportMeansCode" }, { name: "CarrierIdentifier" }, { name: "TransportIdentifier" }] },
        { tag: "LOC", name: "Place/Location Identification", mandatory: true, fields: [{ name: "LocationQualifier" }, { name: "LocationIdentifier" }, { name: "LocationName" }] },
        { tag: "CNT", name: "Control Total", mandatory: false, fields: [{ name: "ControlQualifier" }, { name: "ControlValue" }] },
        { tag: "UNT", name: "Message Trailer", mandatory: true, fields: [{ name: "MessageSegmentCount" }, { name: "MessageReferenceNumber" }] },
        { tag: "UNZ", name: "Interchange Trailer", mandatory: true, fields: [{ name: "InterchangeControlCount" }, { name: "InterchangeControlReference" }] }
      ]
    }
  },
  "CODECO": {
    code: "CODECO",
    name: "Container Gate Movement",
    structure: {
      segments: [
        { tag: "UNB", name: "Message Service String", mandatory: true, fields: [{ name: "SyntaxIdentifier" }, { name: "SenderIdentification" }, { name: "RecipientIdentification" }, { name: "PreparationDateAndTime" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageReferenceNumber" }, { name: "MessageType" }, { name: "MessageVersionNumber" }] },
        { tag: "BGM", name: "Beginning of Message", mandatory: true, fields: [{ name: "DocumentTypeCode" }, { name: "DocumentIdentifier" }, { name: "DocumentStatus" }] },
        { tag: "DTM", name: "Date/Time/Period", mandatory: true, fields: [{ name: "DateTimeQualifier" }, { name: "DateTimeValue" }, { name: "DateFormatQualifier" }] },
        { tag: "LOC", name: "Place/Location Identification", mandatory: true, fields: [{ name: "LocationQualifier" }, { name: "TerminalLocationCode" }] },
        { tag: "NAD", name: "Name and Address", mandatory: false, fields: [{ name: "PartyQualifier" }, { name: "PartyIdentifier" }] },
        { tag: "EQD", name: "Equipment Details", mandatory: true, fields: [{ name: "EquipmentTypeCode" }, { name: "EquipmentIdentifier" }, { name: "ContainerNumber" }, { name: "ContainerStatusCode" }] },
        { tag: "CNT", name: "Control Total", mandatory: false, fields: [{ name: "ControlQualifier" }, { name: "ControlValue" }] },
        { tag: "UNT", name: "Message Trailer", mandatory: true, fields: [{ name: "MessageSegmentCount" }, { name: "MessageReferenceNumber" }] },
        { tag: "UNZ", name: "Interchange Trailer", mandatory: true, fields: [{ name: "InterchangeControlCount" }, { name: "InterchangeControlReference" }] }
      ]
    }
  },
  "COARRI": {
    code: "COARRI",
    name: "Vessel Arrival Notice",
    structure: {
      segments: [
        { tag: "UNB", name: "Message Service String", mandatory: true, fields: [{ name: "SyntaxIdentifier" }, { name: "SenderIdentification" }, { name: "RecipientIdentification" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageReferenceNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Beginning of Message", mandatory: true, fields: [{ name: "DocumentTypeCode" }, { name: "DocumentIdentifier" }] },
        { tag: "DTM", name: "Date/Time/Period", mandatory: true, fields: [{ name: "DateTimeQualifier" }, { name: "DateTimeValue" }] },
        { tag: "TDT", name: "Transport Details", mandatory: true, fields: [{ name: "VesselName" }, { name: "VoyageNumber" }, { name: "CallSign" }] },
        { tag: "LOC", name: "Place/Location Identification", mandatory: true, fields: [{ name: "PortOfArrival" }, { name: "PortOfDischarge" }] },
        { tag: "NAD", name: "Name and Address", mandatory: true, fields: [{ name: "ShippingAgent" }, { name: "Carrier" }] },
        { tag: "CNT", name: "Control Total", mandatory: false, fields: [{ name: "ContainerCount" }, { name: "PackageCount" }] },
        { tag: "UNT", name: "Message Trailer", mandatory: true, fields: [{ name: "MessageSegmentCount" }, { name: "MessageReferenceNumber" }] },
        { tag: "UNZ", name: "Interchange Trailer", mandatory: true, fields: [{ name: "InterchangeControlCount" }] }
      ]
    }
  },
  "CUSDEC": {
    code: "CUSDEC",
    name: "Customs Declaration",
    structure: {
      segments: [
        { tag: "UNB", name: "Message Service String", mandatory: true, fields: [{ name: "SyntaxIdentifier" }, { name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageReferenceNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Beginning of Message", mandatory: true, fields: [{ name: "DeclarationTypeCode" }, { name: "DeclarationNumber" }, { name: "DeclarationStatus" }] },
        { tag: "DTM", name: "Date/Time/Period", mandatory: true, fields: [{ name: "DeclarationDate" }, { name: "SubmissionDate" }] },
        { tag: "NAD", name: "Name and Address", mandatory: true, fields: [{ name: "Declarant" }, { name: "Consignor" }, { name: "Consignee" }, { name: "Importer" }, { name: "Exporter" }] },
        { tag: "LOC", name: "Place/Location Identification", mandatory: true, fields: [{ name: "CountryOfOrigin" }, { name: "PortOfLoading" }, { name: "PortOfDischarge" }] },
        { tag: "GIS", name: "General Indicator", mandatory: false, fields: [{ name: "IndicatorType" }, { name: "IndicatorValue" }] },
        { tag: "CUX", name: "Currencies", mandatory: false, fields: [{ name: "CurrencyCode" }, { name: "ExchangeRate" }] },
        { tag: "MOA", name: "Monetary Amount", mandatory: true, fields: [{ name: "DeclaredValue" }, { name: "StatisticalValue" }, { name: "InvoiceValue" }] },
        { tag: "TAX", name: "Duty/Tax/Fee Details", mandatory: false, fields: [{ name: "TaxTypeCode" }, { name: "TaxAmount" }] },
        { tag: "UNT", name: "Message Trailer", mandatory: true, fields: [{ name: "MessageSegmentCount" }, { name: "MessageReferenceNumber" }] },
        { tag: "UNZ", name: "Interchange Trailer", mandatory: true, fields: [{ name: "InterchangeControlCount" }] }
      ]
    }
  },
  "IFTMBC": {
    code: "IFTMBC",
    name: "Booking Message",
    structure: {
      segments: [
        { tag: "UNB", name: "Interchange Header", mandatory: true, fields: [{ name: "SyntaxIdentifier" }, { name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageReferenceNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Beginning of Message", mandatory: true, fields: [{ name: "BookingRequestNumber" }, { name: "BookingDate" }] },
        { tag: "DTM", name: "Date/Time Info", mandatory: true, fields: [{ name: "ETD" }, { name: "ETA" }, { name: "LatestBookingDate" }] },
        { tag: "NAD", name: "Party Information", mandatory: true, fields: [{ name: "Shipper" }, { name: "Consignee" }, { name: "Carrier" }] },
        { tag: "LOC", name: "Ports", mandatory: true, fields: [{ name: "PortOfLoading" }, { name: "PortOfDischarge" }] },
        { tag: "TDT", name: "Transport Details", mandatory: true, fields: [{ name: "VesselName" }, { name: "VoyageNumber" }] },
        { tag: "CNT", name: "Totals", mandatory: false, fields: [{ name: "ContainerCount" }, { name: "TEU" }] },
        { tag: "UNT", name: "Message Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "Interchange Trailer", mandatory: true, fields: [{ name: "MessageCount" }, { name: "InterchangeRefNumber" }] }
      ]
    }
  },
  "COPRAR": {
    code: "COPRAR",
    name: "Order/Loading Details",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document Info", mandatory: true, fields: [{ name: "OrderNumber" }, { name: "OrderDate" }] },
        { tag: "DTM", name: "Dates", mandatory: true, fields: [{ name: "RequiredDeliveryDate" }, { name: "DocumentDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Shipper" }, { name: "Receiver" }, { name: "Carrier" }] },
        { tag: "LOC", name: "Locations", mandatory: true, fields: [{ name: "LoadingPoint" }, { name: "DeliveryPoint" }] },
        { tag: "TDT", name: "Transport", mandatory: true, fields: [{ name: "TransportMode" }, { name: "CarrierID" }] },
        { tag: "CNT", name: "Counts", mandatory: false, fields: [{ name: "ContainerCount" }, { name: "PackageCount" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "COREOR": {
    code: "COREOR",
    name: "Release Order",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "ReleaseNumber" }, { name: "ReleaseDate" }] },
        { tag: "DTM", name: "Dates", mandatory: true, fields: [{ name: "ReleaseDate" }, { name: "ValidUntilDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "ReleasedBy" }, { name: "ReleasedTo" }] },
        { tag: "LOC", name: "Location", mandatory: true, fields: [{ name: "ReleaseLocation" }, { name: "PickupLocation" }] },
        { tag: "RFF", name: "References", mandatory: true, fields: [{ name: "BLNumber" }, { name: "ContainerNumber" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "ORDERS": {
    code: "ORDERS",
    name: "Purchase Order",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "OrderNumber" }, { name: "OrderType" }] },
        { tag: "BGM", name: "Beginning", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }] },
        { tag: "DTM", name: "Date", mandatory: true, fields: [{ name: "DocumentDate" }, { name: "DeliveryDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Buyer" }, { name: "Seller" }, { name: "DeliveryParty" }] },
        { tag: "LIN", name: "Line Items", mandatory: true, fields: [{ name: "ItemNumber" }, { name: "ArticleNumber" }, { name: "Quantity" }] },
        { tag: "PRI", name: "Price", mandatory: true, fields: [{ name: "UnitPrice" }, { name: "Currency" }] },
        { tag: "MOA", name: "Amount", mandatory: false, fields: [{ name: "TotalAmount" }, { name: "TaxAmount" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "OrderNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "CUSCAR": {
    code: "CUSCAR",
    name: "Customs Manifest",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "ManifestNumber" }, { name: "ManifestDate" }] },
        { tag: "DTM", name: "Dates", mandatory: true, fields: [{ name: "SubmissionDate" }, { name: "ApprovalDate" }] },
        { tag: "LOC", name: "Ports", mandatory: true, fields: [{ name: "PortOfLoading" }, { name: "PortOfDischarge" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Shipper" }, { name: "Consignee" }, { name: "Customs" }] },
        { tag: "GIS", name: "Indicators", mandatory: false, fields: [{ name: "IndicatorType" }, { name: "IndicatorCode" }] },
        { tag: "CNT", name: "Totals", mandatory: true, fields: [{ name: "ContainerCount" }, { name: "PackageCount" }, { name: "TotalWeight" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "INVOIC": {
    code: "INVOIC",
    name: "Invoice",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "InvoiceNumber" }, { name: "InvoiceType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Dates", mandatory: true, fields: [{ name: "InvoiceDate" }, { name: "DueDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Invoicer" }, { name: "Invoicee" }, { name: "PaymentParty" }] },
        { tag: "LIN", name: "Line Items", mandatory: true, fields: [{ name: "ItemNumber" }, { name: "Description" }, { name: "Quantity" }] },
        { tag: "MOA", name: "Amounts", mandatory: true, fields: [{ name: "LineAmount" }, { name: "TotalAmount" }, { name: "TaxAmount" }, { name: "DueAmount" }] },
        { tag: "TAX", name: "Tax Info", mandatory: false, fields: [{ name: "TaxType" }, { name: "TaxRate" }, { name: "TaxAmount" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "InvoiceNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "VERMAS": {
    code: "VERMAS",
    name: "Verified Gross Mass",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Date", mandatory: true, fields: [{ name: "CertificationDate" }, { name: "SubmissionDeadline" }] },
        { tag: "RFF", name: "References", mandatory: true, fields: [{ name: "ContainerNumber" }, { name: "BLNumber" }] },
        { tag: "MEA", name: "Measurements", mandatory: true, fields: [{ name: "MeasurementType" }, { name: "Weight" }, { name: "Unit" }, { name: "WeightIndicator" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Shipper" }, { name: "CertifyingParty" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "IFTDGN": {
    code: "IFTDGN",
    name: "Dangerous Goods Declaration",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Date", mandatory: true, fields: [{ name: "DocumentDate" }, { name: "ShipmentDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Shipper" }, { name: "Consignee" }, { name: "Declarant" }] },
        { tag: "LOC", name: "Locations", mandatory: true, fields: [{ name: "OriginPort" }, { name: "DestinationPort" }] },
        { tag: "GIS", name: "Danger Info", mandatory: true, fields: [{ name: "DangerCode" }, { name: "UNNumber" }, { name: "ProperName" }, { name: "HazardClass" }, { name: "PackingGroup" }] },
        { tag: "MEA", name: "Measures", mandatory: true, fields: [{ name: "Quantity" }, { name: "Unit" }, { name: "GrossWeight" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "UCUSTOMS-INC": {
    code: "UCUSTOMS-INC",
    name: "Customs Inbound Message",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Date", mandatory: true, fields: [{ name: "SubmissionDate" }, { name: "ProcessingDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Customs" }, { name: "Declarant" }, { name: "Broker" }] },
        { tag: "LOC", name: "Location", mandatory: true, fields: [{ name: "CustomsPort" }, { name: "Warehouse" }] },
        { tag: "GIS", name: "Indicators", mandatory: false, fields: [{ name: "IndicatorType" }, { name: "Status" }] },
        { tag: "CNT", name: "Totals", mandatory: false, fields: [{ name: "ItemCount" }, { name: "TotalWeight" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  },
  "UCUSTOMS-OUT": {
    code: "UCUSTOMS-OUT",
    name: "Customs Outbound Message",
    structure: {
      segments: [
        { tag: "UNB", name: "Header", mandatory: true, fields: [{ name: "Sender" }, { name: "Recipient" }] },
        { tag: "UNH", name: "Message Header", mandatory: true, fields: [{ name: "MessageRefNumber" }, { name: "MessageType" }] },
        { tag: "BGM", name: "Document", mandatory: true, fields: [{ name: "DocumentType" }, { name: "DocumentNumber" }, { name: "DocumentDate" }] },
        { tag: "DTM", name: "Date", mandatory: true, fields: [{ name: "ClearanceDate" }, { name: "ReleaseDate" }] },
        { tag: "NAD", name: "Parties", mandatory: true, fields: [{ name: "Customs" }, { name: "Importer" }, { name: "Broker" }] },
        { tag: "LOC", name: "Location", mandatory: true, fields: [{ name: "CustomsPort" }, { name: "ReleaseWarehouse" }] },
        { tag: "GIS", name: "Status", mandatory: true, fields: [{ name: "ClearanceStatus" }, { name: "ReleaseCode" }] },
        { tag: "CNT", name: "Totals", mandatory: false, fields: [{ name: "ContainerCount" }, { name: "PackageCount" }] },
        { tag: "UNT", name: "Trailer", mandatory: true, fields: [{ name: "SegmentCount" }, { name: "MessageRefNumber" }] },
        { tag: "UNZ", name: "End", mandatory: true, fields: [{ name: "MessageCount" }, { name: "RefNumber" }] }
      ]
    }
  }
}

const state = () => ({
  documentSpecifications: documentSpecs.documentSpecifications || [],
  messageStructures: messageStructures,
  selectedDocument: null,
  filterCategory: null,
  filterDirection: null,
  filterFormat: null,
  searchQuery: ''
})

const getters = {
  allDocuments: (state) => state.documentSpecifications,
  
  documentById: (state) => (id) => {
    return state.documentSpecifications.find(doc => doc.id === id)
  },
  
  getMessageStructure: (state) => (code) => {
    return state.messageStructures[code]
  },
  
  documentByCode: (state) => (code) => {
    return state.documentSpecifications.find(doc => doc.code === code)
  },
  
  documentsByCategory: (state) => (category) => {
    return state.documentSpecifications.filter(doc => doc.category === category)
  },
  
  documentsByDirection: (state) => (direction) => {
    return state.documentSpecifications.filter(doc => doc.direction === direction)
  },
  
  documentsByFormat: (state) => (format) => {
    return state.documentSpecifications.filter(doc => 
      doc.primaryFormat === format || 
      doc.alternateFormats.some(alt => alt.format === format)
    )
  },
  
  documentsByTransportMethod: (state) => (method) => {
    return state.documentSpecifications.filter(doc =>
      doc.transportMethods.some(transport => 
        transport.method === method && transport.supported
      )
    )
  },
  
  filteredDocuments: (state) => {
    let filtered = state.documentSpecifications
    
    // Filter by category
    if (state.filterCategory) {
      filtered = filtered.filter(doc => doc.category === state.filterCategory)
    }
    
    // Filter by direction
    if (state.filterDirection) {
      filtered = filtered.filter(doc => doc.direction === state.filterDirection)
    }
    
    // Filter by format
    if (state.filterFormat) {
      filtered = filtered.filter(doc => 
        doc.primaryFormat === state.filterFormat || 
        doc.alternateFormats.some(alt => alt.format === state.filterFormat)
      )
    }
    
    // Filter by search query
    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase()
      filtered = filtered.filter(doc =>
        doc.code.toLowerCase().includes(query) ||
        doc.name.toLowerCase().includes(query) ||
        doc.category.toLowerCase().includes(query)
      )
    }
    
    return filtered
  },
  
  categories: () => documentSpecs.categories || [],
  
  supportedFormats: () => documentSpecs.supportedFormats || [],
  
  supportedTransportMethods: () => documentSpecs.supportedTransportMethods || [],
  
  directions: () => documentSpecs.directions || [],
  
  documentCount: (state) => state.documentSpecifications.length,
  
  activeDocuments: (state) => state.documentSpecifications.filter(doc => doc.status === 'Active'),
  
  getDocumentFormatSupport: (state) => (code, format) => {
    const doc = state.documentSpecifications.find(d => d.code === code)
    if (!doc) return false
    return doc.primaryFormat === format || 
           doc.alternateFormats.some(alt => alt.format === format && alt.supported !== false)
  },
  
  getDocumentTransportSupport: (state) => (code, method) => {
    const doc = state.documentSpecifications.find(d => d.code === code)
    if (!doc) return false
    return doc.transportMethods.some(transport => 
      transport.method === method && transport.supported !== false
    )
  }
}

const mutations = {
  SET_SELECTED_DOCUMENT(state, document) {
    state.selectedDocument = document
  },
  
  SET_FILTER_CATEGORY(state, category) {
    state.filterCategory = category
  },
  
  SET_FILTER_DIRECTION(state, direction) {
    state.filterDirection = direction
  },
  
  SET_FILTER_FORMAT(state, format) {
    state.filterFormat = format
  },
  
  SET_SEARCH_QUERY(state, query) {
    state.searchQuery = query
  },
  
  CLEAR_FILTERS(state) {
    state.filterCategory = null
    state.filterDirection = null
    state.filterFormat = null
    state.searchQuery = ''
  },
  
  UPDATE_DOCUMENT(state, updatedDoc) {
    const index = state.documentSpecifications.findIndex(doc => doc.id === updatedDoc.id)
    if (index !== -1) {
      state.documentSpecifications.splice(index, 1, updatedDoc)
    }
  }
}

const actions = {
  selectDocument({ commit }, document) {
    commit('SET_SELECTED_DOCUMENT', document)
  },
  
  filterByCategory({ commit }, category) {
    commit('SET_FILTER_CATEGORY', category)
  },
  
  filterByDirection({ commit }, direction) {
    commit('SET_FILTER_DIRECTION', direction)
  },
  
  filterByFormat({ commit }, format) {
    commit('SET_FILTER_FORMAT', format)
  },
  
  searchDocuments({ commit }, query) {
    commit('SET_SEARCH_QUERY', query)
  },
  
  clearFilters({ commit }) {
    commit('CLEAR_FILTERS')
  },
  
  updateDocument({ commit }, updatedDoc) {
    commit('UPDATE_DOCUMENT', updatedDoc)
  },
  
  resetSelection({ commit }) {
    commit('SET_SELECTED_DOCUMENT', null)
  }
}

export default {
  namespaced: true,
  state,
  getters,
  mutations,
  actions
}
