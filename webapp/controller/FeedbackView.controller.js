sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/m/MessagePopover",
  "sap/m/MessageItem",
  "sap/ui/core/library",
  "sap/ui/core/UIComponent"
], function (Controller, JSONModel, MessageToast, MessageBox, MessagePopover, MessageItem, coreLibrary, UIComponent) {
  "use strict";

  // Shortcut for sap.ui.core.MessageType
  var MessageType = coreLibrary.MessageType;

  return Controller.extend("converted.feedbackview.controller.FeedbackView", {
    /**
     * Called when the view is initialized.
     * Sets up the models and message handling.
     */
    onInit: function () {
      // Initialize models
      var oView = this.getView();

      // Load mock data for customers
      var oCustomerModel = new JSONModel();
      oCustomerModel.loadData("model/mockData/customers.json", null, false); // synchronous loading for simplicity
      oView.setModel(oCustomerModel, "customers");

      // Load mock data for products
      var oProductModel = new JSONModel();
      oProductModel.loadData("model/mockData/products.json", null, false);
      oView.setModel(oProductModel, "products");

      // Load mock data for orders
      var oOrderModel = new JSONModel();
      oOrderModel.loadData("model/mockData/orders.json", null, false);
      oView.setModel(oOrderModel, "orders");

      var oFeedbackModel = new JSONModel({
        rating: "3", // Default rating
        comments: "",
        imageURL: ""
      });
      oView.setModel(oFeedbackModel, "feedback");

      // Initialize message model for MessageArea/MessagePopover
      var oMessageModel = new JSONModel({
        messages: [
          {
            type: MessageType.Success,
            title: "System Information",
            description: "Application converted successfully, Use AI optimize for better result",
            subtitle: "Conversion complete",
            counter: 1
          }
        ]
      });
      oView.setModel(oMessageModel, "messages");
      
      // Converted from WebDynpro: 2025-09-03T07:33:47.885Z
    },

    /**
     * Handle the submission of feedback.
     */
    onSubmit: function () {
      var oFeedbackModel = this.getView().getModel("feedback");
      var oFeedbackData = oFeedbackModel.getData();

      // Validate inputs (basic validation)
      if (!oFeedbackData.comments) {
        MessageBox.error("Please enter your comments.");
        return;
      }

      // Simulate sending the feedback data
      setTimeout(function () {
        MessageToast.show("Feedback submitted successfully!");
        // Reset the form
        oFeedbackModel.setData({
          rating: "3",
          comments: "",
          imageURL: ""
        });
      }, 1000);
    },

    /**
     * Event handler for rating selection change.
     * @param {sap.ui.base.Event} oEvent The event object.
     */
    onRatingChange: function (oEvent) {
      var sRating = oEvent.getParameter("selectedKey");
      this.getView().getModel("feedback").setProperty("/rating", sRating);
    },

    /**
     * Event handler for image upload.
     * @param {sap.ui.base.Event} oEvent The event object.
     */
    onImageUpload: function (oEvent) {
      // In a real application, this would handle the image upload logic.
      // For now, we'll just update the image URL.
      var sImageUrl = oEvent.getParameter("value"); // Assuming the InputField's value is the image URL
      this.getView().getModel("feedback").setProperty("/imageURL", sImageUrl);
      MessageToast.show("Image URL updated");
    },

    /**
     * Open message popover (for MessageArea elements)
     * @param {sap.ui.base.Event} oEvent The event object
     */
    handleMessagePopoverPress: function (oEvent) {
      if (!this._messagePopover) {
        this._messagePopover = new MessagePopover({
          items: {
            path: "messages>/messages",
            template: new MessageItem({
              type: "{messages>type}",
              title: "{messages>title}",
              description: "{messages>description}",
              subtitle: "{messages>subtitle}",
              counter: "{messages>counter}"
            })
          }
        });

        this.getView().byId("messagePopoverBtn").addDependent(this._messagePopover);
      }

      this._messagePopover.toggle(oEvent.getSource());
    }
  });
});
