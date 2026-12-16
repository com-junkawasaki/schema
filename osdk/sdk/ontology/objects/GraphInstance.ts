import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SchemaDefinition } from './SchemaDefinition.js';
import type { ValidationRun } from './ValidationRun.js';
import type { VertexPart } from './VertexPart.js';
import type { EdgeAttribute } from './EdgeAttribute.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GraphInstance {
  export type PropertyKeys =
    | 'attrId'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'edgeCount'
    | 'egressPermitted'
    | 'executionMode'
    | 'formatName'
    | 'governanceStatus'
    | 'graphId'
    | 'isHypergraph'
    | 'loadedAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'sampleFilePath'
    | 'schemaId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vertexCount';

  export interface Links {
    readonly definingSchema: $SingleLinkAccessor<SchemaDefinition>;
    readonly owningGraph: $SingleLinkAccessor<EdgeAttribute>;
    readonly validationRuns: ValidationRun.ObjectSet;
    readonly vertexParts: VertexPart.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AttrId'
     */
    readonly attrId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EdgeCount'
     */
    readonly edgeCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FormatName'
     */
    readonly formatName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GraphId'
     */
    readonly graphId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsHypergraph'
     */
    readonly isHypergraph: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoadedAt'
     */
    readonly loadedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SampleFilePath'
     */
    readonly sampleFilePath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SchemaId'
     */
    readonly schemaId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VertexCount'
     */
    readonly vertexCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GraphInstance, GraphInstance.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphInstance.Props = keyof GraphInstance.Props,
  > = $Osdk.Instance<GraphInstance, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GraphInstance.Props = keyof GraphInstance.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GraphInstance extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GraphInstance';
  primaryKeyApiName: 'graphId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GraphInstance.ObjectSet;
    props: GraphInstance.Props;
    linksType: GraphInstance.Links;
    strictProps: GraphInstance.StrictProps;
    requiredProps: 'graphId';
    apiName: 'GraphInstance';
    description: 'A concrete graph represented in one of the supported DSL formats, used as a test or production data sample.';
    displayName: 'Graph Instance';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      definingSchema: $ObjectMetadata.Link<SchemaDefinition, false>;
      owningGraph: $ObjectMetadata.Link<EdgeAttribute, false>;
      validationRuns: $ObjectMetadata.Link<ValidationRun, true>;
      vertexParts: $ObjectMetadata.Link<VertexPart, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'graphId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AttrId'
       */
      attrId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EdgeCount'
       */
      edgeCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FormatName'
       */
      formatName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GraphId'
       */
      graphId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsHypergraph'
       */
      isHypergraph: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoadedAt'
       */
      loadedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SampleFilePath'
       */
      sampleFilePath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SchemaId'
       */
      schemaId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VertexCount'
       */
      vertexCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.GraphInstance';
    status: 'ACTIVE';
    titleProperty: 'graphId';
    type: 'object';
    visibility: undefined;
  };
}

export const GraphInstance = {
  type: 'object',
  apiName: 'GraphInstance',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'graphId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GraphInstance',
  },
} satisfies GraphInstance & { internalDoNotUseMetadata: { rid: string } } as GraphInstance;
