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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3141 under ADR-2608130100 and ADR-0093.",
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

export const objFieldSample = defineObject({
  apiName: "FieldSample",
  displayName: "Field Sample",
  pluralDisplayName: "Field Samples",
  description: "A physical soil, water, or crop sample collected by the field-sampling robot and tracked through chain-of-custody.",
  primaryKeyPropertyApiName: "sampleId",
  titlePropertyApiName: "sampleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sampleId: str(),
    collectionSite: str(),
    sampleType: str(),
    collectedAt: ts(),
    robotId: str(),
    chainCustodySealed: bool(),
    actorId: str(),
    siteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMeasurementRecord = defineObject({
  apiName: "MeasurementRecord",
  displayName: "Measurement Record",
  pluralDisplayName: "Measurement Records",
  description: "An on-site or lab measurement taken from a field sample, produced by the physics probe or lab instrument.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    sampleId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    measuredAt: ts(),
    instrumentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint that gates high-risk or safety-critical actions before they reach the robot.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateLevel: str(),
    requiresHumanSignOff: bool(),
    lastEvaluatedAt: ts(),
    active: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldLabActor = defineObject({
  apiName: "FieldLabActor",
  displayName: "Field Lab Actor",
  pluralDisplayName: "Field Lab Actors",
  description: "The autonomous actor that proposes actions for field-sampling and lab analysis under governor oversight.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    robotFleetId: str(),
    lastHeartbeat: ts(),
    operatingMode: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objChainCustodyEntry = defineObject({
  apiName: "ChainCustodyEntry",
  displayName: "Chain of Custody Entry",
  pluralDisplayName: "Chain of Custody Entrys",
  description: "An immutable ledger entry recording a custody transfer or handling event for a field sample.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    sampleId: str(),
    eventDescription: str(),
    occurredAt: ts(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldLabSite = defineObject({
  apiName: "FieldLabSite",
  displayName: "Field Lab Site",
  pluralDisplayName: "Field Lab Sites",
  description: "A physical location where field sampling or lab analysis is conducted, with associated risk and access metadata.",
  primaryKeyPropertyApiName: "siteId",
  titlePropertyApiName: "siteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    siteId: str(),
    siteName: str(),
    riskLevel: str(),
    protectedArea: bool(),
    lastInspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSampleMeasurement = defineLink({
  apiName: "sampleMeasurement",
  one: {
    object: objFieldSample,
    metadata: {
      apiName: "measurements",
      displayName: "measurements",
      pluralDisplayName: "measurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMeasurementRecord,
    metadata: {
      apiName: "originatingSample",
      displayName: "originatingSample",
      pluralDisplayName: "originatingSample",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sampleId",
});

export const linkActorSampleCollection = defineLink({
  apiName: "actorSampleCollection",
  one: {
    object: objFieldLabActor,
    metadata: {
      apiName: "collectedSamples",
      displayName: "collectedSamples",
      pluralDisplayName: "collectedSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSample,
    metadata: {
      apiName: "collectingActor",
      displayName: "collectingActor",
      pluralDisplayName: "collectingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGateActionApproval = defineLink({
  apiName: "gateActionApproval",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "gatedActors",
      displayName: "gatedActors",
      pluralDisplayName: "gatedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldLabActor,
    metadata: {
      apiName: "governingGate",
      displayName: "governingGate",
      pluralDisplayName: "governingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkSiteSampleOrigin = defineLink({
  apiName: "siteSampleOrigin",
  one: {
    object: objFieldLabSite,
    metadata: {
      apiName: "siteSamples",
      displayName: "siteSamples",
      pluralDisplayName: "siteSamples",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldSample,
    metadata: {
      apiName: "originatingSite",
      displayName: "originatingSite",
      pluralDisplayName: "originatingSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "siteId",
});

export const linkCustodyLedgerEntry = defineLink({
  apiName: "custodyLedgerEntry",
  one: {
    object: objFieldSample,
    metadata: {
      apiName: "custodyEntries",
      displayName: "custodyEntries",
      pluralDisplayName: "custodyEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objChainCustodyEntry,
    metadata: {
      apiName: "trackedSample",
      displayName: "trackedSample",
      pluralDisplayName: "trackedSample",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sampleId",
});

export const actionCollectFieldSample = defineCreateObjectAction({
  objectType: objFieldSample,
  apiName: "collect-field-sample",
  displayName: "Collect Field Sample",
  description: "Dispatches the field-sampling robot to collect a new sample at a designated site and creates the FieldSample record.",
  status: "active",
  parameterConfiguration: {
    sampleId: reqStr(),
    collectionSite: reqStr(),
    sampleType: reqStr(),
    collectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records human sign-off on a high or safety-critical gate, allowing the gated actor to proceed.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateLevel: reqStr(),
    requiresHumanSignOff: reqBool(),
    lastEvaluatedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordMeasurement = defineCreateObjectAction({
  objectType: objMeasurementRecord,
  apiName: "record-measurement",
  displayName: "Record Measurement",
  description: "Logs an instrument or probe measurement result against an existing field sample.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    sampleId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealChainCustody = defineCreateObjectAction({
  objectType: objChainCustodyEntry,
  apiName: "seal-chain-custody",
  displayName: "Seal Chain of Custody",
  description: "Appends a sealing event to the custody ledger and marks the sample container as sealed.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    sampleId: reqStr(),
    eventDescription: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHaltFieldLabActor = defineCreateObjectAction({
  objectType: objFieldLabActor,
  apiName: "halt-field-lab-actor",
  displayName: "Halt Field Lab Actor",
  description: "Transitions the actor to halted mode, stopping all proposed actions until manually resumed.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    robotFleetId: reqStr(),
    lastHeartbeat: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
