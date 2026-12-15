import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSponsoredPlacement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosureRequired: {
      displayName: 'DisclosureRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    disclosureText: {
      displayName: 'DisclosureText';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    placementTitle: {
      displayName: 'PlacementTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revenueAmount: {
      displayName: 'RevenueAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Publishes a sponsored placement after passing the disclosure gate (16 CFR Part 255 native-advertising disclosure) and entity-verification gate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosureRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly disclosureText: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly placementTitle: ActionParam.PrimitiveType<'string'>;

    readonly revenueAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Publishes a sponsored placement after passing the disclosure gate (16 CFR Part 255 native-advertising disclosure) and entity-verification gate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSponsoredPlacement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSponsoredPlacement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Publishes a sponsored placement after passing the disclosure gate (16 CFR Part 255 native-advertising disclosure) and entity-verification gate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} disclosureRequired
 * @param {ActionParam.PrimitiveType<"string">} disclosureText
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} placementTitle
 * @param {ActionParam.PrimitiveType<"double">} [revenueAmount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSponsoredPlacement extends ActionDefinition<publishSponsoredPlacement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSponsoredPlacement';
    description: 'Publishes a sponsored placement after passing the disclosure gate (16 CFR Part 255 native-advertising disclosure) and entity-verification gate.';
    displayName: 'Publish Sponsored Placement';
    modifiedEntities: {
      SponsoredPlacement: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSponsoredPlacement.ParamsDefinition;
    rid: 'ri.action.publish-sponsored-placement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-sponsored-placement';

    signatures: publishSponsoredPlacement.Signatures;
  };
  apiName: 'publishSponsoredPlacement';
  type: 'action';
  unsanitizedApiName: 'publish-sponsored-placement';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSponsoredPlacement: publishSponsoredPlacement = {
  apiName: 'publishSponsoredPlacement',
  type: 'action',
  unsanitizedApiName: 'publish-sponsored-placement',
  osdkMetadata: $osdkMetadata,
};
