const db = require("../config/db");

// Get all customers
exports.getAllCustomers = (req, res) => {
  const sql = "SELECT * FROM customers";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "success", data: rows });
  });
};

// Get single customer
exports.getCustomerById = (req, res) => {
  const sql = "SELECT * FROM customers WHERE id = ?";
  db.get(sql, [req.params.id], (err, row) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!row) return res.status(404).json({ error: "Customer not found" });
    res.json({ message: "success", data: row });
  });
};

// Create customer
exports.createCustomer = (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  if (!first_name || !last_name || !phone_number) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const sql = `INSERT INTO customers (first_name, last_name, phone_number) VALUES (?, ?, ?)`;
  db.run(sql, [first_name, last_name, phone_number], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res
      .status(201)
      .json({ id: this.lastID, first_name, last_name, phone_number });
  });
};

// Update customer
exports.updateCustomer = (req, res) => {
  const { first_name, last_name, phone_number } = req.body;
  const sql = `UPDATE customers SET first_name = ?, last_name = ?, phone_number = ? WHERE id = ?`;
  db.run(
    sql,
    [first_name, last_name, phone_number, req.params.id],
    function (err) {
      if (err) return res.status(400).json({ error: err.message });
      res.json({ message: "Customer updated", changes: this.changes });
    }
  );
};

// Delete customer
exports.deleteCustomer = (req, res) => {
  const sql = "DELETE FROM customers WHERE id = ?";
  db.run(sql, [req.params.id], function (err) {
    if (err) return res.status(400).json({ error: err.message });
    res.json({ message: "Customer deleted", changes: this.changes });
  });
};
