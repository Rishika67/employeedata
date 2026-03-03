// sap.ui.define([
//     "sap/ui/core/mvc/Controller"
// ], function (Controller) {
//     "use strict";

//     return Controller.extend("app.employeeinfo.controller.EmployeeTable", {

//         onInit: function () {
//             // Model already set in View1 controller (shared model)
//             var oModel = this.getOwnerComponent().getModel("tableModel");
//             this.getView().setModel(oModel, "tableModel");
//         },

//         onBack: function () {
//             this.getOwnerComponent().getRouter().navTo("RouteEmployeeForm");
//         }

//     });
// });