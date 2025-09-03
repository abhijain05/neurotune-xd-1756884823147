sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  return Controller.extend("converted.feedbackview.controller.App", {
    /**
     * Called when the app controller is initialized.
     * Sets up routing and handles initial navigation.
     */
    onInit: function () {
      console.log("App controller initialized");

      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      if (oRouter) {
        console.log("Router found, initializing navigation");

        // Attach event handler for bypassed routes
        oRouter.attachBypassed(function (oEvent) {
          console.log("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to main view if no hash is set or hash is empty
        if (!window.location.hash || window.location.hash === "#") {
          console.log("No hash found, navigating to main route");
          // Use a timeout to ensure the router is fully initialized
          setTimeout(function () {
            oRouter.navTo("main"); // Navigate to the 'main' route
          }, 100);
        }
      } else {
        console.error("Router not found in App controller");
      }
    }
  });
});
