sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
function (Controller) {
    "use strict";

    return Controller.extend("teste.controller.View1", {
        onInit: function () {
            
            // Para a Mensagem Welcome com parametro paulo
            var oView = this.getView();
            var oModel = new sap.ui.model.json.JSONModel();
            oModel.setData({"utilizador": {"nome": "Paulo"}}); //Definir o modelo
            oView.setModel(oModel); // Colocar o modelo dentro da view

            var oView = this.getView();
            var oModel2 = new sap.ui.model.json.JSONModel();
            oModel2.setData({"utilizador": {"nome": "Paulo"}}); //Definir o modelo
            oModel2.setDefaultBindingMode(sap.ui.model.BindingMode.TwoWay);
            oView.setModel(oModel2,"twoway"); // Colocar o modelo dentro da view           
            
           
            
            var oModel = new sap.ui.model.odata.v2.ODataModel("/sap/opu/odata/sap/ZPP_00004_SRV/");
            this.getView().setModel(oModel);
            this.byId("table1").bindRows("/GestaoContentorCabSet");

        },

        onPress: function (){
            alert("Carregas-te no botão");
        }
    });
});
