<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# com-junkawasaki/schema — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.com-junkawasaki-schema-v1`
- **Display Name**: Graph DSL Schema Registry
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `graphDslSchemaRegistryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `graphDslSchemaRegistryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SchemaDefinition` (PK: `schemaId`) — A JSON Schema definition for a specific graph DSL format, stored as a versioned artifact in the repository.
- `GraphInstance` (PK: `graphId`) — A concrete graph represented in one of the supported DSL formats, used as a test or production data sample.
- `ValidationRun` (PK: `runId`) — A single execution of the validate.js script against a graph instance, recording pass/fail status and diagnostics.
- `VertexPart` (PK: `partId`) — A partition (part) of vertices within a graph, used to express multipartite graph structure in the VE and VEI formats.
- `EdgeAttribute` (PK: `attrId`) — An extended attribute attached to an edge in a graph DSL, such as spring constant, weight, or area value.
- `IncidenceEntry` (PK: `entryId`) — A single entry in an incidence list (i field) mapping a vertex to an edge, used in VEI, UWI, and SPIN formats.
