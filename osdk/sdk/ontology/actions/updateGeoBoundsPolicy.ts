import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGeoBoundsPolicy {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    boundsLatitude: {
      displayName: 'BoundsLatitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    boundsLongitude: {
      displayName: 'BoundsLongitude';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    privacyEnforced: {
      displayName: 'PrivacyEnforced';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    regionCode: {
      displayName: 'RegionCode';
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
   * Updates geographic bounds and residential-privacy enforcement settings for a portal's content curation region.
   */
  export interface Params {
    readonly boundsLatitude: ActionParam.PrimitiveType<'double'>;

    readonly boundsLongitude?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly privacyEnforced: ActionParam.PrimitiveType<'boolean'>;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates geographic bounds and residential-privacy enforcement settings for a portal's content curation region.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGeoBoundsPolicy.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGeoBoundsPolicy.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates geographic bounds and residential-privacy enforcement settings for a portal's content curation region.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} boundsLatitude
 * @param {ActionParam.PrimitiveType<"double">} [boundsLongitude]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} privacyEnforced
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGeoBoundsPolicy extends ActionDefinition<updateGeoBoundsPolicy.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGeoBoundsPolicy';
    description: "Updates geographic bounds and residential-privacy enforcement settings for a portal's content curation region.";
    displayName: 'Update Geo-Bounds Policy';
    modifiedEntities: {
      GeoBoundsPolicy: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGeoBoundsPolicy.ParamsDefinition;
    rid: 'ri.action.update-geo-bounds-policy';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-geo-bounds-policy';

    signatures: updateGeoBoundsPolicy.Signatures;
  };
  apiName: 'updateGeoBoundsPolicy';
  type: 'action';
  unsanitizedApiName: 'update-geo-bounds-policy';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGeoBoundsPolicy: updateGeoBoundsPolicy = {
  apiName: 'updateGeoBoundsPolicy',
  type: 'action',
  unsanitizedApiName: 'update-geo-bounds-policy',
  osdkMetadata: $osdkMetadata,
};
