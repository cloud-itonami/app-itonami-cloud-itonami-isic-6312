import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-6312 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objPortalCurator = defineObject({
  apiName: "PortalCurator",
  displayName: "Portal Curator",
  pluralDisplayName: "Portal Curators",
  description: "An operator entity that aggregates and curates third-party content and links for a web portal, analogous to the Yahoo!/AOL/MSN portal class of business.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    leiCode: str(),
    registrationDate: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentSource = defineObject({
  apiName: "ContentSource",
  displayName: "Content Source",
  pluralDisplayName: "Content Sources",
  description: "A third-party content provider or feed whose material is aggregated and curated by the portal, subject to license-scope and provenance gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    licenseScope: str(),
    provenanceVerified: bool(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSponsoredPlacement = defineObject({
  apiName: "SponsoredPlacement",
  displayName: "Sponsored Placement",
  pluralDisplayName: "Sponsored Placements",
  description: "A monetized placement or referral arrangement on the portal, subject to native-advertising disclosure under 16 CFR Part 255.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    placementTitle: str(),
    disclosureRequired: bool(),
    disclosureText: str(),
    revenueAmount: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGeoBoundsPolicy = defineObject({
  apiName: "GeoBoundsPolicy",
  displayName: "Geographic Bounds Policy",
  pluralDisplayName: "Geographic Bounds Policys",
  description: "A policy defining geographic bounds and residential-privacy constraints for content curation and placement targeting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    regionCode: str(),
    privacyEnforced: bool(),
    boundsLatitude: dbl(),
    boundsLongitude: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing governance decisions, gate evaluations, and curation actions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    gateResult: str(),
    recordedAt: ts(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEntityVerificationRecord = defineObject({
  apiName: "EntityVerificationRecord",
  displayName: "Entity Verification Record",
  pluralDisplayName: "Entity Verification Records",
  description: "A verification record confirming business identity via ISO 17442 LEI and FTC Act §5 compliance for advertiser or sponsor entities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verifiedEntityName: str(),
    leiCode: str(),
    verificationPassed: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCuratedContentSources = defineLink({
  apiName: "curatedContentSources",
  one: {
    object: objPortalCurator,
    metadata: {
      apiName: "curatedContentSources",
      displayName: "curatedContentSources",
      pluralDisplayName: "curatedContentSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentSource,
    metadata: {
      apiName: "curatingPortal",
      displayName: "curatingPortal",
      pluralDisplayName: "curatingPortal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHostedSponsoredPlacements = defineLink({
  apiName: "hostedSponsoredPlacements",
  one: {
    object: objPortalCurator,
    metadata: {
      apiName: "hostedSponsoredPlacements",
      displayName: "hostedSponsoredPlacements",
      pluralDisplayName: "hostedSponsoredPlacements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSponsoredPlacement,
    metadata: {
      apiName: "hostingPortal",
      displayName: "hostingPortal",
      pluralDisplayName: "hostingPortal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedGeoPolicies = defineLink({
  apiName: "governedGeoPolicies",
  one: {
    object: objPortalCurator,
    metadata: {
      apiName: "governedGeoPolicies",
      displayName: "governedGeoPolicies",
      pluralDisplayName: "governedGeoPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGeoBoundsPolicy,
    metadata: {
      apiName: "governingPortal",
      displayName: "governingPortal",
      pluralDisplayName: "governingPortal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLoggedAuditEntries = defineLink({
  apiName: "loggedAuditEntries",
  one: {
    object: objPortalCurator,
    metadata: {
      apiName: "loggedAuditEntries",
      displayName: "loggedAuditEntries",
      pluralDisplayName: "loggedAuditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "loggingPortal",
      displayName: "loggingPortal",
      pluralDisplayName: "loggingPortal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedSponsorEntities = defineLink({
  apiName: "verifiedSponsorEntities",
  one: {
    object: objSponsoredPlacement,
    metadata: {
      apiName: "verifiedSponsorEntities",
      displayName: "verifiedSponsorEntities",
      pluralDisplayName: "verifiedSponsorEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEntityVerificationRecord,
    metadata: {
      apiName: "sponsoringPlacement",
      displayName: "sponsoringPlacement",
      pluralDisplayName: "sponsoringPlacement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveContentSource = defineCreateObjectAction({
  objectType: objContentSource,
  apiName: "approve-content-source",
  displayName: "Approve Content Source",
  description: "Approves a third-party content source after passing the source-provenance gate and license-scope gate (17 U.S.C. §107 fair-use-excerpt ceiling).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceName: reqStr(),
    licenseScope: reqStr(),
    provenanceVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSponsoredPlacement = defineCreateObjectAction({
  objectType: objSponsoredPlacement,
  apiName: "publish-sponsored-placement",
  displayName: "Publish Sponsored Placement",
  description: "Publishes a sponsored placement after passing the disclosure gate (16 CFR Part 255 native-advertising disclosure) and entity-verification gate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    placementTitle: reqStr(),
    disclosureRequired: reqBool(),
    disclosureText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger capturing a governance decision or gate evaluation result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    gateResult: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifySponsorEntity = defineCreateObjectAction({
  objectType: objEntityVerificationRecord,
  apiName: "verify-sponsor-entity",
  displayName: "Verify Sponsor Entity",
  description: "Initiates or completes entity verification via ISO 17442 LEI lookup and FTC Act §5 compliance check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verifiedEntityName: reqStr(),
    leiCode: reqStr(),
    verificationPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGeoBoundsPolicy = defineCreateObjectAction({
  objectType: objGeoBoundsPolicy,
  apiName: "update-geo-bounds-policy",
  displayName: "Update Geo-Bounds Policy",
  description: "Updates geographic bounds and residential-privacy enforcement settings for a portal's content curation region.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    regionCode: reqStr(),
    privacyEnforced: reqBool(),
    boundsLatitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
