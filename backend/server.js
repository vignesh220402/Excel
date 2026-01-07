const express = require("express");
const cors = require("cors");
const XLSX = require("xlsx");
const path = require("path");

const app = express();
app.use(cors());

const EXCEL_PATH = path.join(__dirname, "users.xlsx");

function readExcel() {
  const workbook = XLSX.readFile(EXCEL_PATH);
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  return XLSX.utils.sheet_to_json(sheet);
}

// EXACT ID MATCH ONLY
app.get("/users/search/:id", (req, res) => {
  const searchId = req.params.id.trim();
  const data = readExcel();

  const result = data.filter(user =>
    user.ID !== undefined &&
    user.ID.toString() === searchId
  );

  res.json(result);
});

app.listen(3000, () => {
  console.log("✅ Backend running on http://localhost:3000");
});
