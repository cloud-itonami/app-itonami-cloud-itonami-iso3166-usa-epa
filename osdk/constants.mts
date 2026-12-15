export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-epa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eparegulatorycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166UsaEpa" as const;
export const ONTOLOGY_DISPLAY_NAME = "EPA Environmental Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking EPA regulatory citations, procurement obligations, and compliance documentation within the USA-EPA agency-level ISO 3166 taxonomy leaf." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/epa-regulatory-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryCitation": "entityId",
  "ProcurementObligation": "entityId",
  "ComplianceDocument": "entityId",
  "MarketParticipant": "entityId",
  "CitationCatalog": "entityId",
  "GovernanceArtifact": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-citation-against-ecfr": {
    "objectType": "RegulatoryCitation",
    "primaryKey": "entityId"
  },
  "file-compliance-document": {
    "objectType": "ComplianceDocument",
    "primaryKey": "entityId"
  },
  "register-market-participant": {
    "objectType": "MarketParticipant",
    "primaryKey": "entityId"
  },
  "publish-citation-catalog": {
    "objectType": "CitationCatalog",
    "primaryKey": "entityId"
  },
  "flag-legacy-trap-citation": {
    "objectType": "RegulatoryCitation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
