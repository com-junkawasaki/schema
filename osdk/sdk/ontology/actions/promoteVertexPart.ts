import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteVertexPart {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    graphId: {
      displayName: 'GraphId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isBipartiteSide: {
      displayName: 'IsBipartiteSide';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    partId: {
      displayName: 'PartId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partLabel: {
      displayName: 'PartLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    vertexCount: {
      displayName: 'VertexCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Promotes a vertex partition to a bipartite side designation, enforcing U/W naming conventions.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly graphId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isBipartiteSide: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly partId: ActionParam.PrimitiveType<'string'>;

    readonly partLabel: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vertexCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promotes a vertex partition to a bipartite side designation, enforcing U/W naming conventions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteVertexPart.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteVertexPart.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promotes a vertex partition to a bipartite side designation, enforcing U/W naming conventions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entryId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [graphId]
 * @param {ActionParam.PrimitiveType<"boolean">} isBipartiteSide
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} partId
 * @param {ActionParam.PrimitiveType<"string">} partLabel
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} vertexCount
 */
export interface promoteVertexPart extends ActionDefinition<promoteVertexPart.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteVertexPart';
    description: 'Promotes a vertex partition to a bipartite side designation, enforcing U/W naming conventions.';
    displayName: 'Promote Vertex Part';
    modifiedEntities: {
      VertexPart: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteVertexPart.ParamsDefinition;
    rid: 'ri.action.promote-vertex-part';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-vertex-part';

    signatures: promoteVertexPart.Signatures;
  };
  apiName: 'promoteVertexPart';
  type: 'action';
  unsanitizedApiName: 'promote-vertex-part';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteVertexPart: promoteVertexPart = {
  apiName: 'promoteVertexPart',
  type: 'action',
  unsanitizedApiName: 'promote-vertex-part',
  osdkMetadata: $osdkMetadata,
};
