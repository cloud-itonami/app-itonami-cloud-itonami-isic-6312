export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-6312" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-631-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.webportalcuration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic6312" as const;
export const ONTOLOGY_DISPLAY_NAME = "Web Portal Curation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 6312 web portals that aggregate and curate third-party content, enforce license-scope and native-advertising disclosure gates, and monetize via sponsored placement and" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/web-portal-curation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PortalCurator": "entityId",
  "ContentSource": "entityId",
  "SponsoredPlacement": "entityId",
  "GeoBoundsPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "EntityVerificationRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-content-source": {
    "objectType": "ContentSource",
    "primaryKey": "entityId"
  },
  "publish-sponsored-placement": {
    "objectType": "SponsoredPlacement",
    "primaryKey": "entityId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "verify-sponsor-entity": {
    "objectType": "EntityVerificationRecord",
    "primaryKey": "entityId"
  },
  "update-geo-bounds-policy": {
    "objectType": "GeoBoundsPolicy",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
