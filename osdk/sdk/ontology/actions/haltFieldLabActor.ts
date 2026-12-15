import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace haltFieldLabActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorName: {
      displayName: 'ActorName';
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
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operatingMode: {
      displayName: 'OperatingMode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    robotFleetId: {
      displayName: 'RobotFleetId';
      multiplicity: false;
      nullable: false;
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
   * Transitions the actor to halted mode, stopping all proposed actions until manually resumed.
   */
  export interface Params {
    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastHeartbeat: ActionParam.PrimitiveType<'timestamp'>;

    readonly operatingMode?: ActionParam.PrimitiveType<'string'> | null;

    readonly robotFleetId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the actor to halted mode, stopping all proposed actions until manually resumed.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: haltFieldLabActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<haltFieldLabActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the actor to halted mode, stopping all proposed actions until manually resumed.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastHeartbeat
 * @param {ActionParam.PrimitiveType<"string">} [operatingMode]
 * @param {ActionParam.PrimitiveType<"string">} robotFleetId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface haltFieldLabActor extends ActionDefinition<haltFieldLabActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'haltFieldLabActor';
    description: 'Transitions the actor to halted mode, stopping all proposed actions until manually resumed.';
    displayName: 'Halt Field Lab Actor';
    modifiedEntities: {
      FieldLabActor: {
        created: true;
        modified: false;
      };
    };
    parameters: haltFieldLabActor.ParamsDefinition;
    rid: 'ri.action.halt-field-lab-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'halt-field-lab-actor';

    signatures: haltFieldLabActor.Signatures;
  };
  apiName: 'haltFieldLabActor';
  type: 'action';
  unsanitizedApiName: 'halt-field-lab-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const haltFieldLabActor: haltFieldLabActor = {
  apiName: 'haltFieldLabActor',
  type: 'action',
  unsanitizedApiName: 'halt-field-lab-actor',
  osdkMetadata: $osdkMetadata,
};
