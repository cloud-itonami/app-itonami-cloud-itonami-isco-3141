export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3141" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-314-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.fieldlabsciencesupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3141" as const;
export const ONTOLOGY_DISPLAY_NAME = "Field & Lab Science Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 3141 (Life Science Technicians) covering field-sampling robots, sample chain-of-custody, governor-gated actions, and measurement records." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/field-lab-science-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FieldSample": "sampleId",
  "MeasurementRecord": "measurementId",
  "GovernorGate": "gateId",
  "FieldLabActor": "actorId",
  "ChainCustodyEntry": "entryId",
  "FieldLabSite": "siteId"
} as const;
export const ACTION_BINDINGS = {
  "collect-field-sample": {
    "objectType": "FieldSample",
    "primaryKey": "sampleId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "gateId"
  },
  "record-measurement": {
    "objectType": "MeasurementRecord",
    "primaryKey": "measurementId"
  },
  "seal-chain-custody": {
    "objectType": "ChainCustodyEntry",
    "primaryKey": "entryId"
  },
  "halt-field-lab-actor": {
    "objectType": "FieldLabActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
