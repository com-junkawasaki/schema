import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attachEdgeAttribute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attrId: {
      displayName: 'AttrId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attrKey: {
      displayName: 'AttrKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attrType: {
      displayName: 'AttrType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    attrValue: {
      displayName: 'AttrValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Attaches a physical or structural attribute to an edge within a graph instance.
   */
  export interface Params {
    readonly attrId: ActionParam.PrimitiveType<'string'>;

    readonly attrKey: ActionParam.PrimitiveType<'string'>;

    readonly attrType: ActionParam.PrimitiveType<'string'>;

    readonly attrValue: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Attaches a physical or structural attribute to an edge within a graph instance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attachEdgeAttribute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attachEdgeAttribute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Attaches a physical or structural attribute to an edge within a graph instance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} attrId
 * @param {ActionParam.PrimitiveType<"string">} attrKey
 * @param {ActionParam.PrimitiveType<"string">} attrType
 * @param {ActionParam.PrimitiveType<"double">} attrValue
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attachEdgeAttribute extends ActionDefinition<attachEdgeAttribute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attachEdgeAttribute';
    description: 'Attaches a physical or structural attribute to an edge within a graph instance.';
    displayName: 'Attach Edge Attribute';
    modifiedEntities: {
      EdgeAttribute: {
        created: true;
        modified: false;
      };
    };
    parameters: attachEdgeAttribute.ParamsDefinition;
    rid: 'ri.action.attach-edge-attribute';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attach-edge-attribute';

    signatures: attachEdgeAttribute.Signatures;
  };
  apiName: 'attachEdgeAttribute';
  type: 'action';
  unsanitizedApiName: 'attach-edge-attribute';
  osdkMetadata: typeof $osdkMetadata;
}

export const attachEdgeAttribute: attachEdgeAttribute = {
  apiName: 'attachEdgeAttribute',
  type: 'action',
  unsanitizedApiName: 'attach-edge-attribute',
  osdkMetadata: $osdkMetadata,
};
