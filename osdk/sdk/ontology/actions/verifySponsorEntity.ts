import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifySponsorEntity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    leiCode: {
      displayName: 'LeiCode';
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
    verificationPassed: {
      displayName: 'VerificationPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verifiedEntityName: {
      displayName: 'VerifiedEntityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Initiates or completes entity verification via ISO 17442 LEI lookup and FTC Act §5 compliance check.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leiCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verifiedEntityName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or completes entity verification via ISO 17442 LEI lookup and FTC Act §5 compliance check.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifySponsorEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifySponsorEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or completes entity verification via ISO 17442 LEI lookup and FTC Act §5 compliance check.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} leiCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} verificationPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} verifiedEntityName
 */
export interface verifySponsorEntity extends ActionDefinition<verifySponsorEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifySponsorEntity';
    description: 'Initiates or completes entity verification via ISO 17442 LEI lookup and FTC Act §5 compliance check.';
    displayName: 'Verify Sponsor Entity';
    modifiedEntities: {
      EntityVerificationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifySponsorEntity.ParamsDefinition;
    rid: 'ri.action.verify-sponsor-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-sponsor-entity';

    signatures: verifySponsorEntity.Signatures;
  };
  apiName: 'verifySponsorEntity';
  type: 'action';
  unsanitizedApiName: 'verify-sponsor-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifySponsorEntity: verifySponsorEntity = {
  apiName: 'verifySponsorEntity',
  type: 'action',
  unsanitizedApiName: 'verify-sponsor-entity',
  osdkMetadata: $osdkMetadata,
};
