/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["app/employeeinfo/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
