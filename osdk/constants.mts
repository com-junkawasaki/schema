export const REPO_FULL_NAME = "com-junkawasaki/schema" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.com-junkawasaki-schema-v1" as const;
export const ONTOLOGY_NAMESPACE = "com.junkawasaki.graphdslschemaregistry" as const;
export const ONTOLOGY_API_NAME = "comJunkawasakiSchema" as const;
export const ONTOLOGY_DISPLAY_NAME = "Graph DSL Schema Registry" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing graph DSL schema definitions, validation artifacts, and graph instances across eight graph representation formats." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "graphDslSchemaRegistryToRepositoryAnchor",
    "fromObject": "SchemaDefinition",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "graphDslSchemaRegistryToCanonicalParent",
    "fromObject": "SchemaDefinition",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/graph-dsl-schema-registry-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SchemaDefinition": "schemaId",
  "GraphInstance": "graphId",
  "ValidationRun": "runId",
  "VertexPart": "partId",
  "EdgeAttribute": "attrId",
  "IncidenceEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "register-schema-definition": {
    "objectType": "SchemaDefinition",
    "primaryKey": "schemaId"
  },
  "validate-graph-instance": {
    "objectType": "ValidationRun",
    "primaryKey": "runId"
  },
  "deactivate-schema-version": {
    "objectType": "SchemaDefinition",
    "primaryKey": "schemaId"
  },
  "promote-vertex-part": {
    "objectType": "VertexPart",
    "primaryKey": "partId"
  },
  "attach-edge-attribute": {
    "objectType": "EdgeAttribute",
    "primaryKey": "attrId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
