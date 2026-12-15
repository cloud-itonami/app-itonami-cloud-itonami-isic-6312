import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveContentSource {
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
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseScope: {
      displayName: 'LicenseScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceVerified: {
      displayName: 'ProvenanceVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceName: {
      displayName: 'SourceName';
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
   * Approves a third-party content source after passing the source-provenance gate and license-scope gate (17 U.S.C. §107 fair-use-excerpt ceiling).
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseScope: ActionParam.PrimitiveType<'string'>;

    readonly provenanceVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a third-party content source after passing the source-provenance gate and license-scope gate (17 U.S.C. §107 fair-use-excerpt ceiling).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveContentSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveContentSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a third-party content source after passing the source-provenance gate and license-scope gate (17 U.S.C. §107 fair-use-excerpt ceiling).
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
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} licenseScope
 * @param {ActionParam.PrimitiveType<"boolean">} provenanceVerified
 * @param {ActionParam.PrimitiveType<"string">} sourceName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveContentSource extends ActionDefinition<approveContentSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveContentSource';
    description: 'Approves a third-party content source after passing the source-provenance gate and license-scope gate (17 U.S.C. §107 fair-use-excerpt ceiling).';
    displayName: 'Approve Content Source';
    modifiedEntities: {
      ContentSource: {
        created: true;
        modified: false;
      };
    };
    parameters: approveContentSource.ParamsDefinition;
    rid: 'ri.action.approve-content-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-content-source';

    signatures: approveContentSource.Signatures;
  };
  apiName: 'approveContentSource';
  type: 'action';
  unsanitizedApiName: 'approve-content-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveContentSource: approveContentSource = {
  apiName: 'approveContentSource',
  type: 'action',
  unsanitizedApiName: 'approve-content-source',
  osdkMetadata: $osdkMetadata,
};
