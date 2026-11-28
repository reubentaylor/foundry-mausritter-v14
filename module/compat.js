/**
 * Small compatibility helpers.
 *
 * Foundry V10 introduced the `foundry.utils.*` namespace for helpers like
 * mergeObject/duplicate/expandObject while keeping bare global aliases
 * (`mergeObject(...)`, `duplicate(...)`) around for old code. Those global
 * aliases were removed in a later core version, so this system now calls
 * the namespaced versions directly everywhere.
 *
 * A few other classes moved into namespaces during the V13 ApplicationV2
 * reorganisation (e.g. `renderTemplate`, the `Actors`/`Items` world
 * collections). Where we weren't able to confirm from the public docs
 * whether the old bare global still exists as a compatibility shim, we
 * resolve the namespaced path first and fall back to the historical
 * global so this keeps working even if a future core version restores
 * (or a slightly earlier one still has) the old name.
 */

export const renderMausritterTemplate =
  foundry.applications?.handlebars?.renderTemplate ?? globalThis.renderTemplate;

export const ActorsCollection =
  foundry.documents?.collections?.Actors ?? globalThis.Actors;

export const ItemsCollection =
  foundry.documents?.collections?.Items ?? globalThis.Items;

export const DieTerm =
  foundry.dice?.terms?.Die ?? globalThis.Die;

/**
 * As of V13, the bare globals for the legacy "AppV1" application classes
 * (ActorSheet, ItemSheet, Dialog, FormApplication, Application, ...) are
 * still usable but log a "You are accessing the global ... which is now
 * namespaced under foundry.appv1..." deprecation warning on every access
 * (confirmed live against a running V13/V14 client). Backwards-compatible
 * support for the bare globals is removed in V15. Use these instead of the
 * bare names to stay quiet and keep working past that removal.
 */
export const ActorSheetV1 =
  foundry.appv1?.sheets?.ActorSheet ?? globalThis.ActorSheet;

export const ItemSheetV1 =
  foundry.appv1?.sheets?.ItemSheet ?? globalThis.ItemSheet;

export const DialogV1 =
  foundry.appv1?.api?.Dialog ?? globalThis.Dialog;

export const FormApplicationV1 =
  foundry.appv1?.api?.FormApplication ?? globalThis.FormApplication;
