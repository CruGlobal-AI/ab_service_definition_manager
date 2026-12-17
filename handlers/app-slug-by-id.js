/**
 * app-slug-by-id
 * Find the URL slug for an App ID. The inverse of app-id-by-slug.
 * Used when we build a Mobile PWA URL (QR code) from an App ID.
 */

import ABBootstrap from "../AppBuilder/ABBootstrap.js";
import appSlug from "../utils/appSlug.js";

export default {
   /**
    * Key: the cote message key we respond to.
    */
   key: "definition_manager.app-slug-by-id",

   /**
    * inputValidation
    * define the expected inputs to this service handler.
    */
   inputValidation: {
      ID: { string: { uuid: true }, required: true },
   },

   /**
    * fn
    * Responds with { slug } (null when the App is not found).
    * @param {obj} req
    * @param {fn} cb  node style callback(err, results)
    */
   fn: async function handler(req, cb) {
      req.log("definition_manager.app-slug-by-id:");

      let errorContext = "";
      try {
         errorContext = "Error initializing ABFactory";
         const AB = await ABBootstrap.init(req);

         errorContext = "Error finding App for slug";
         const app = AB.applications((a) => a.id == req.param("ID"))[0];

         cb(null, { slug: app ? appSlug(app.name) : null });
      } catch (err) {
         req.notify.developer(err, {
            context: `Service:definition_manager.app-slug-by-id: ${errorContext}`,
         });
         cb(err);
      }
   },
};
