/**
 * app-id-by-slug
 * Find the App ID for a URL slug (ex: "kitchen-pwa" from the App name
 * "kitchen_pwa"). Used by the Mobile PWA's pretty URLs:
 *    /{tenant}/mobile/{slug}
 */

import ABBootstrap from "../AppBuilder/ABBootstrap.js";
import appSlug from "../utils/appSlug.js";

export default {
   /**
    * Key: the cote message key we respond to.
    */
   key: "definition_manager.app-id-by-slug",

   /**
    * inputValidation
    * define the expected inputs to this service handler.
    */
   inputValidation: {
      slug: { string: true, required: true },
   },

   /**
    * fn
    * Responds with { ID } for the single App matching the slug.
    * ID is null when no App matches, or when more than one App matches
    * (ambiguous: the caller should show an error).
    * @param {obj} req
    * @param {fn} cb  node style callback(err, results)
    */
   fn: async function handler(req, cb) {
      req.log("definition_manager.app-id-by-slug:");

      let errorContext = "";
      try {
         errorContext = "Error initializing ABFactory";
         const AB = await ABBootstrap.init(req);

         errorContext = "Error matching App slug";
         const slug = req.param("slug");
         const matches = AB.applications((a) => appSlug(a.name) === slug);

         if (matches.length !== 1) {
            cb(null, { ID: null, matches: matches.length });
            return;
         }

         cb(null, { ID: matches[0].id, matches: 1 });
      } catch (err) {
         req.notify.developer(err, {
            context: `Service:definition_manager.app-id-by-slug: ${errorContext}`,
         });
         cb(err);
      }
   },
};
