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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-usa-epa under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryCitation = defineObject({
  apiName: "RegulatoryCitation",
  displayName: "Regulatory Citation",
  pluralDisplayName: "Regulatory Citations",
  description: "A single byte-exact citation entry from the eCFR versioner API, recording the label description, retrieval date, and machine endpoint for a USA-EPA regulatory provision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    labelDescription: str(),
    retrievalDate: ts(),
    machineEndpoint: str(),
    citationHat: str(),
    citationTopic: str(),
    isLegacyTrap: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementObligation = defineObject({
  apiName: "ProcurementObligation",
  displayName: "Procurement Obligation",
  pluralDisplayName: "Procurement Obligations",
  description: "A procurement or regulatory obligation imposed by EPA on market participants, such as EPAAR (48 CFR chapter 15) requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    regulatoryCfrChapter: str(),
    isDesignatorObligation: bool(),
    isBuyerObligation: bool(),
    effectiveDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceDocument = defineObject({
  apiName: "ComplianceDocument",
  displayName: "Compliance Document",
  pluralDisplayName: "Compliance Documents",
  description: "A document artifact required for environmental-compliance or acquisition-eligibility filing by market participants operating under EPA regulations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    documentTitle: str(),
    submissionDeadline: ts(),
    isFiled: bool(),
    filingDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketParticipant = defineObject({
  apiName: "MarketParticipant",
  displayName: "Market Participant",
  pluralDisplayName: "Market Participants",
  description: "An entity (organization or individual) participating in EPA public procurement or subject to EPA environmental-compliance requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    participantName: str(),
    participantType: str(),
    isEligibleForAcquisition: bool(),
    registrationDate: ts(),
    ociDisclosureStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationCatalog = defineObject({
  apiName: "CitationCatalog",
  displayName: "Citation Catalog",
  pluralDisplayName: "Citation Catalogs",
  description: "The aggregate catalog of 30 citations and 4 checked absences for the USA-EPA leaf, verified against the eCFR versioner API.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iso3166Code: str(),
    parentIso3166Code: str(),
    totalCitationCount: int(),
    checkedAbsenceCount: int(),
    lastVerifiedDate: ts(),
    catalogStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceArtifact = defineObject({
  apiName: "GovernanceArtifact",
  displayName: "Governance Artifact",
  pluralDisplayName: "Governance Artifacts",
  description: "A governance document or policy artifact governing the EPA compliance service blueprint, including organizational structure and social-impact commitments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactType: str(),
    artifactTitle: str(),
    ooyakeId: str(),
    headRole: str(),
    socialImpactCommitments: str(),
    isPubliclyAccessible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogContainsCitation = defineLink({
  apiName: "catalogContainsCitation",
  one: {
    object: objCitationCatalog,
    metadata: {
      apiName: "catalogRecords",
      displayName: "catalogRecords",
      pluralDisplayName: "catalogRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryCitation,
    metadata: {
      apiName: "containingCatalog",
      displayName: "containingCatalog",
      pluralDisplayName: "containingCatalog",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCitationSupportsObligation = defineLink({
  apiName: "citationSupportsObligation",
  one: {
    object: objRegulatoryCitation,
    metadata: {
      apiName: "supportedObligations",
      displayName: "supportedObligations",
      pluralDisplayName: "supportedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementObligation,
    metadata: {
      apiName: "supportingCitations",
      displayName: "supportingCitations",
      pluralDisplayName: "supportingCitations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationRequiresDocument = defineLink({
  apiName: "obligationRequiresDocument",
  one: {
    object: objProcurementObligation,
    metadata: {
      apiName: "requiredDocuments",
      displayName: "requiredDocuments",
      pluralDisplayName: "requiredDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceDocument,
    metadata: {
      apiName: "fulfillingObligation",
      displayName: "fulfillingObligation",
      pluralDisplayName: "fulfillingObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipantSubjectToObligation = defineLink({
  apiName: "participantSubjectToObligation",
  one: {
    object: objMarketParticipant,
    metadata: {
      apiName: "subjectObligations",
      displayName: "subjectObligations",
      pluralDisplayName: "subjectObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementObligation,
    metadata: {
      apiName: "subjectParticipants",
      displayName: "subjectParticipants",
      pluralDisplayName: "subjectParticipants",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceGovernsCatalog = defineLink({
  apiName: "governanceGovernsCatalog",
  one: {
    object: objGovernanceArtifact,
    metadata: {
      apiName: "governedCatalogs",
      displayName: "governedCatalogs",
      pluralDisplayName: "governedCatalogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationCatalog,
    metadata: {
      apiName: "governingArtifacts",
      displayName: "governingArtifacts",
      pluralDisplayName: "governingArtifacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyCitationAgainstEcfr = defineCreateObjectAction({
  objectType: objRegulatoryCitation,
  apiName: "verify-citation-against-ecfr",
  displayName: "Verify Citation Against eCFR",
  description: "Re-verify a regulatory citation against the official eCFR versioner API, updating the retrieval date, machine endpoint, and isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    labelDescription: reqStr(),
    retrievalDate: reqTs(),
    machineEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileComplianceDocument = defineCreateObjectAction({
  objectType: objComplianceDocument,
  apiName: "file-compliance-document",
  displayName: "File Compliance Document",
  description: "Mark a compliance document as filed, recording the filing date and updating the isFiled status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    documentTitle: reqStr(),
    submissionDeadline: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMarketParticipant = defineCreateObjectAction({
  objectType: objMarketParticipant,
  apiName: "register-market-participant",
  displayName: "Register Market Participant",
  description: "Register a new market participant in the EPA procurement system, establishing eligibility and OCI disclosure tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    participantName: reqStr(),
    participantType: reqStr(),
    isEligibleForAcquisition: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCitationCatalog = defineCreateObjectAction({
  objectType: objCitationCatalog,
  apiName: "publish-citation-catalog",
  displayName: "Publish Citation Catalog",
  description: "Transition the citation catalog status from verified to published, making it available for downstream consumers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iso3166Code: reqStr(),
    parentIso3166Code: reqStr(),
    totalCitationCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLegacyTrapCitation = defineCreateObjectAction({
  objectType: objRegulatoryCitation,
  apiName: "flag-legacy-trap-citation",
  displayName: "Flag Legacy Trap Citation",
  description: "Mark a citation as a legacy trap entry, indicating it may contain outdated or misleading regulatory information.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    labelDescription: reqStr(),
    retrievalDate: reqTs(),
    machineEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
