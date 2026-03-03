sap.ui.define([                               
    "sap/ui/core/mvc/Controller",              
    "sap/m/MessageBox",                        
    "sap/m/MessageToast"                       
], function (Controller, MessageBox, MessageToast) { 
    "use strict";                              

    return Controller.extend("app.employeeinfo.controller.EmployeeForm", { 
        onInit: function () {                  

            var oModel = new sap.ui.model.json.JSONModel({ 
                employees: []                  
            });
            this.getOwnerComponent().setModel(oModel, "tableModel"); 
        },

        onNameChange: function (oEvent) {     
            var sValue = oEvent.getParameter("value"); 
            var oInput = oEvent.getSource();   

            var regex = /^[A-Za-z ]+$/;        

            if (!regex.test(sValue)) {         
                oInput.setValueState("Error"); 
                oInput.setValueStateText("Only alphabets allowed (A-Z, a-z)."); 
            } else {                            
                oInput.setValueState("None");  
            }
        },


        onSubmit: function () {                 

            var oView = this.getView();         
            var sName = oView.byId("inpName").getValue();   
            var sCity = oView.byId("inpCity").getValue();   
            var sEmpId = oView.byId("inpEmpId").getValue(); 
            var sEmail = oView.byId("inpEmail").getValue(); 

            if (!sName || !sCity || !sEmpId || !sEmail) {   
                return MessageBox.error("Please fill all required fields."); 
            }

            var oModel = this.getOwnerComponent().getModel("tableModel"); 
            var aEmployees = oModel.getProperty("/employees");             
            aEmployees.push({                         
                name: sName,                          
                city: sCity,                         
                empId: sEmpId,                        
                email: sEmail                         
            });

            oModel.setProperty("/employees", aEmployees); 

            MessageToast.show("Employee added successfully!"); 

            oView.byId("inpName").setValue("");        
            oView.byId("inpCity").setValue("");        
            oView.byId("inpEmpId").setValue("");       
            oView.byId("inpEmail").setValue("");       

            
        }

    });
});