import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSchemaDefinition = defineObject({
  apiName: "SchemaDefinition",
  displayName: "Schema Definition",
  pluralDisplayName: "Schema Definitions",
  description: "A JSON Schema definition for a specific graph DSL format, stored as a versioned artifact in the repository.",
  primaryKeyPropertyApiName: "schemaId",
  titlePropertyApiName: "schemaId",
  implementsInterfaces: interfaceMapping,
  properties: {
    schemaId: str(),
    formatName: str(),
    filePath: str(),
    version: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGraphInstance = defineObject({
  apiName: "GraphInstance",
  displayName: "Graph Instance",
  pluralDisplayName: "Graph Instances",
  description: "A concrete graph represented in one of the supported DSL formats, used as a test or production data sample.",
  primaryKeyPropertyApiName: "graphId",
  titlePropertyApiName: "graphId",
  implementsInterfaces: interfaceMapping,
  properties: {
    graphId: str(),
    formatName: str(),
    vertexCount: int(),
    edgeCount: int(),
    isHypergraph: bool(),
    sampleFilePath: str(),
    loadedAt: ts(),
    schemaId: str(),
    attrId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationRun = defineObject({
  apiName: "ValidationRun",
  displayName: "Validation Run",
  pluralDisplayName: "Validation Runs",
  description: "A single execution of the validate.js script against a graph instance, recording pass/fail status and diagnostics.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    status: str(),
    errorCount: int(),
    durationMs: dbl(),
    executedAt: ts(),
    graphId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objVertexPart = defineObject({
  apiName: "VertexPart",
  displayName: "Vertex Part",
  pluralDisplayName: "Vertex Parts",
  description: "A partition (part) of vertices within a graph, used to express multipartite graph structure in the VE and VEI formats.",
  primaryKeyPropertyApiName: "partId",
  titlePropertyApiName: "partId",
  implementsInterfaces: interfaceMapping,
  properties: {
    partId: str(),
    partLabel: str(),
    vertexCount: int(),
    isBipartiteSide: bool(),
    graphId: str(),
    entryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEdgeAttribute = defineObject({
  apiName: "EdgeAttribute",
  displayName: "Edge Attribute",
  pluralDisplayName: "Edge Attributes",
  description: "An extended attribute attached to an edge in a graph DSL, such as spring constant, weight, or area value.",
  primaryKeyPropertyApiName: "attrId",
  titlePropertyApiName: "attrId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attrId: str(),
    attrKey: str(),
    attrValue: dbl(),
    attrType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidenceEntry = defineObject({
  apiName: "IncidenceEntry",
  displayName: "Incidence Entry",
  pluralDisplayName: "Incidence Entrys",
  description: "A single entry in an incidence list (i field) mapping a vertex to an edge, used in VEI, UWI, and SPIN formats.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    vertexRef: str(),
    edgeRef: str(),
    position: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSchemaDefinesFormat = defineLink({
  apiName: "schemaDefinesFormat",
  one: {
    object: objSchemaDefinition,
    metadata: {
      apiName: "graphInstances",
      displayName: "graphInstances",
      pluralDisplayName: "graphInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphInstance,
    metadata: {
      apiName: "definingSchema",
      displayName: "definingSchema",
      pluralDisplayName: "definingSchema",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "schemaId",
});

export const linkGraphInstanceValidatedBy = defineLink({
  apiName: "graphInstanceValidatedBy",
  one: {
    object: objGraphInstance,
    metadata: {
      apiName: "validationRuns",
      displayName: "validationRuns",
      pluralDisplayName: "validationRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationRun,
    metadata: {
      apiName: "validatedGraph",
      displayName: "validatedGraph",
      pluralDisplayName: "validatedGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkGraphInstanceContainsPart = defineLink({
  apiName: "graphInstanceContainsPart",
  one: {
    object: objGraphInstance,
    metadata: {
      apiName: "vertexParts",
      displayName: "vertexParts",
      pluralDisplayName: "vertexParts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVertexPart,
    metadata: {
      apiName: "containingGraph",
      displayName: "containingGraph",
      pluralDisplayName: "containingGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "graphId",
});

export const linkEdgeAttributeBelongsToEdge = defineLink({
  apiName: "edgeAttributeBelongsToEdge",
  one: {
    object: objEdgeAttribute,
    metadata: {
      apiName: "edgeAttributes",
      displayName: "edgeAttributes",
      pluralDisplayName: "edgeAttributes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGraphInstance,
    metadata: {
      apiName: "owningGraph",
      displayName: "owningGraph",
      pluralDisplayName: "owningGraph",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "attrId",
});

export const linkIncidenceEntryLinksVertexToEdge = defineLink({
  apiName: "incidenceEntryLinksVertexToEdge",
  one: {
    object: objIncidenceEntry,
    metadata: {
      apiName: "incidenceEntries",
      displayName: "incidenceEntries",
      pluralDisplayName: "incidenceEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objVertexPart,
    metadata: {
      apiName: "vertexPart",
      displayName: "vertexPart",
      pluralDisplayName: "vertexPart",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "graphDslSchemaRegistryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "graphDslSchemaRegistryGovernedRecords",
      displayName: "graphDslSchemaRegistryGovernedRecords",
      pluralDisplayName: "graphDslSchemaRegistryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaDefinition,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "graphDslSchemaRegistryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "graphDslSchemaRegistryDomainItems",
      displayName: "graphDslSchemaRegistryDomainItems",
      pluralDisplayName: "graphDslSchemaRegistryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchemaDefinition,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterSchemaDefinition = defineCreateObjectAction({
  objectType: objSchemaDefinition,
  apiName: "register-schema-definition",
  displayName: "Register Schema Definition",
  description: "Registers a new graph DSL schema definition into the registry, assigning a version and activating it.",
  status: "active",
  parameterConfiguration: {
    schemaId: reqStr(),
    formatName: reqStr(),
    filePath: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateGraphInstance = defineCreateObjectAction({
  objectType: objValidationRun,
  apiName: "validate-graph-instance",
  displayName: "Validate Graph Instance",
  description: "Triggers the validate.js script against a graph instance and records the validation outcome.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    status: reqStr(),
    errorCount: reqInt(),
    durationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateSchemaVersion = defineCreateObjectAction({
  objectType: objSchemaDefinition,
  apiName: "deactivate-schema-version",
  displayName: "Deactivate Schema Version",
  description: "Marks a schema definition version as inactive, preventing new graph instances from being validated against it.",
  status: "active",
  parameterConfiguration: {
    schemaId: reqStr(),
    formatName: reqStr(),
    filePath: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteVertexPart = defineCreateObjectAction({
  objectType: objVertexPart,
  apiName: "promote-vertex-part",
  displayName: "Promote Vertex Part",
  description: "Promotes a vertex partition to a bipartite side designation, enforcing U/W naming conventions.",
  status: "active",
  parameterConfiguration: {
    partId: reqStr(),
    partLabel: reqStr(),
    vertexCount: reqInt(),
    isBipartiteSide: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachEdgeAttribute = defineCreateObjectAction({
  objectType: objEdgeAttribute,
  apiName: "attach-edge-attribute",
  displayName: "Attach Edge Attribute",
  description: "Attaches a physical or structural attribute to an edge within a graph instance.",
  status: "active",
  parameterConfiguration: {
    attrId: reqStr(),
    attrKey: reqStr(),
    attrValue: reqDbl(),
    attrType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
