import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace collectFieldSample {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    chainCustodySealed: {
      displayName: 'ChainCustodySealed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    collectedAt: {
      displayName: 'CollectedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    collectionSite: {
      displayName: 'CollectionSite';
      multiplicity: false;
      nullable: false;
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
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sampleId: {
      displayName: 'SampleId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sampleType: {
      displayName: 'SampleType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    siteId: {
      displayName: 'SiteId';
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
   * Dispatches the field-sampling robot to collect a new sample at a designated site and creates the FieldSample record.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly chainCustodySealed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly collectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly collectionSite: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sampleId: ActionParam.PrimitiveType<'string'>;

    readonly sampleType: ActionParam.PrimitiveType<'string'>;

    readonly siteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches the field-sampling robot to collect a new sample at a designated site and creates the FieldSample record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: collectFieldSample.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<collectFieldSample.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches the field-sampling robot to collect a new sample at a designated site and creates the FieldSample record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [chainCustodySealed]
 * @param {ActionParam.PrimitiveType<"timestamp">} collectedAt
 * @param {ActionParam.PrimitiveType<"string">} collectionSite
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"string">} sampleId
 * @param {ActionParam.PrimitiveType<"string">} sampleType
 * @param {ActionParam.PrimitiveType<"string">} [siteId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface collectFieldSample extends ActionDefinition<collectFieldSample.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'collectFieldSample';
    description: 'Dispatches the field-sampling robot to collect a new sample at a designated site and creates the FieldSample record.';
    displayName: 'Collect Field Sample';
    modifiedEntities: {
      FieldSample: {
        created: true;
        modified: false;
      };
    };
    parameters: collectFieldSample.ParamsDefinition;
    rid: 'ri.action.collect-field-sample';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'collect-field-sample';

    signatures: collectFieldSample.Signatures;
  };
  apiName: 'collectFieldSample';
  type: 'action';
  unsanitizedApiName: 'collect-field-sample';
  osdkMetadata: typeof $osdkMetadata;
}

export const collectFieldSample: collectFieldSample = {
  apiName: 'collectFieldSample',
  type: 'action',
  unsanitizedApiName: 'collect-field-sample',
  osdkMetadata: $osdkMetadata,
};
