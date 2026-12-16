import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { VertexPart } from './VertexPart.js';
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

export namespace IncidenceEntry {
  export type PropertyKeys =
    | 'canonicalTargetId'
    | 'createdAt'
    | 'edgeRef'
    | 'egressPermitted'
    | 'entryId'
    | 'executionMode'
    | 'governanceStatus'
    | 'ontologyVerificationState'
    | 'position'
    | 'repositoryAnchorId'
    | 'updatedAt'
    | 'validationDigest'
    | 'vertexRef';

  export interface Links {
    readonly incidenceEntries: VertexPart.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'EdgeRef'
     */
    readonly edgeRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryId'
     */
    readonly entryId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Position'
     */
    readonly position: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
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
     *   display name: 'VertexRef'
     */
    readonly vertexRef: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IncidenceEntry, IncidenceEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncidenceEntry.Props = keyof IncidenceEntry.Props,
  > = $Osdk.Instance<IncidenceEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IncidenceEntry.Props = keyof IncidenceEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IncidenceEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IncidenceEntry';
  primaryKeyApiName: 'entryId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IncidenceEntry.ObjectSet;
    props: IncidenceEntry.Props;
    linksType: IncidenceEntry.Links;
    strictProps: IncidenceEntry.StrictProps;
    requiredProps: 'entryId';
    apiName: 'IncidenceEntry';
    description: 'A single entry in an incidence list (i field) mapping a vertex to an edge, used in VEI, UWI, and SPIN formats.';
    displayName: 'Incidence Entry';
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
      incidenceEntries: $ObjectMetadata.Link<VertexPart, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entryId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'EdgeRef'
       */
      edgeRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryId'
       */
      entryId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Position'
       */
      position: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'VertexRef'
       */
      vertexRef: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IncidenceEntry';
    status: 'ACTIVE';
    titleProperty: 'entryId';
    type: 'object';
    visibility: undefined;
  };
}

export const IncidenceEntry = {
  type: 'object',
  apiName: 'IncidenceEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entryId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IncidenceEntry',
  },
} satisfies IncidenceEntry & { internalDoNotUseMetadata: { rid: string } } as IncidenceEntry;
