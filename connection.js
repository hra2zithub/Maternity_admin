var mysql = require("mysql");
var util = require("util");
var conn = mysql.createConnection({
    "host":"b57hjt0oardq0e0xz7v6-mysql.services.clever-cloud.com",
    "user":"udz2fva4axdyfubg",
    "password":"ueKSrgEwnnTtym6HrYZ8",
    "database":"b57hjt0oardq0e0xz7v6"
});

var exe = util.promisify(conn.query).bind(conn);

module.exports = exe;
