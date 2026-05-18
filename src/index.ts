/**
 * @amlplugins/vercel-ai-groq
 *
 * Thin namespaced re-export of the native @ai-sdk/groq SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Vercel AI SDK Groq provider — ultra-fast Llama/Mixtral/Gemma inference on Groq LPU.
 */

import * as _sdk from "@ai-sdk/groq";
export * from "@ai-sdk/groq";
export { _sdk as sdk };
export default _sdk;

import * as _secondary from "ai";
export * as secondary from "ai";
export { _secondary };
