/**
 * appSlug
 * test the App name -> URL slug helper used by the Mobile PWA pretty URLs.
 */
import { expect } from "chai";

import appSlug from "../../utils/appSlug.js";

describe("definition_manager: utils/appSlug", function () {
   it("turns underscores into dashes", function () {
      expect(appSlug("kitchen_pwa")).to.equal("kitchen-pwa");
   });

   it("lowercases and joins words with one dash", function () {
      expect(appSlug("Kitchen  Sink PWA")).to.equal("kitchen-sink-pwa");
   });

   it("drops accents", function () {
      expect(appSlug("Café Ünïcode")).to.equal("cafe-unicode");
   });

   it("trims dashes from the ends", function () {
      expect(appSlug("  --My App!--  ")).to.equal("my-app");
   });

   it("returns an empty string for empty input", function () {
      expect(appSlug(undefined)).to.equal("");
      expect(appSlug(null)).to.equal("");
      expect(appSlug("")).to.equal("");
   });
});
